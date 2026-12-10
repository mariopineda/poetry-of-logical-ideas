import fs from "node:fs"
import path from "node:path"
import { parse as parseYaml } from "yaml"

import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"
import { pathToRoot, slugifyFilePath } from "@quartz-community/utils"

type QodEntry = {
  name: string
  slug: string
  courses: string[]
  topic: string
  prerequisites: string[]
  related: string[]
}

const CONTENT_ROOT = path.resolve("content")
const QOD_ROOT = path.join(
  CONTENT_ROOT,
  "Math",
)

function getMarkdownFiles(directory: string): string[] {
  if (!fs.existsSync(directory)) return []

  const results: string[] = []

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name)

    if (entry.isDirectory()) {
      results.push(...getMarkdownFiles(fullPath))
    } else if (
      entry.isFile() &&
      entry.name.toLowerCase().endsWith(".md")
    ) {
      results.push(fullPath)
    }
  }

  return results
}

function extractFrontmatter(source: string): Record<string, any> | null {
  const cleanSource = source.replace(/^\uFEFF/, "")

  const match = cleanSource.match(
    /^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/,
  )

  if (!match) return null

  try {
    return parseYaml(match[1]) as Record<string, any>
  } catch {
    return null
  }
}

function extractRelationshipTarget(value: unknown): string | null {
  if (typeof value !== "string") return null

  let target = value.trim()

  if (target.startsWith("[[") && target.endsWith("]]")) {
    target = target.slice(2, -2)
  }

  target = target.split("|")[0] ?? target
  target = target.split("#")[0] ?? target
  target = target.trim().replace(/\\/g, "/")

  target = path.posix.basename(target)
  target = target.replace(/\.md$/i, "")

  return target.length > 0 ? target : null
}

function relationshipList(value: unknown): string[] {
  if (!Array.isArray(value)) return []

  return value
    .map(extractRelationshipTarget)
    .filter((value): value is string => value !== null)
}

function stringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean)
  }

  if (typeof value === "string" && value.trim()) {
    return [value.trim()]
  }

  return []
}

const qodByName = new Map<string, QodEntry>()
const qodBySlug = new Map<string, QodEntry>()
// OSC_QOD_CANONICAL_CALLOUTS_V1
// The Learning Path / QOD graph use the source callout links as the
// canonical relationship graph. Render these source callouts only once:
// QodRelationships must not append a second, frontmatter-derived block.
const qodWithManualRelationshipCallouts = new Set<string>()

for (const filePath of getMarkdownFiles(QOD_ROOT)) {
  const source = fs.readFileSync(filePath, "utf8")
  const frontmatter = extractFrontmatter(source)

  if (frontmatter?.type !== "qod") continue

  const name = path.basename(filePath, ".md")

  const relativePath = path
    .relative(CONTENT_ROOT, filePath)
    .split(path.sep)
    .join("/")

  const slug = slugifyFilePath(relativePath as any, true) as string

  const entry: QodEntry = {
    name,
    slug,
    courses: stringList(
      frontmatter.course ??
        frontmatter.courses,
    ),
    topic:
      typeof frontmatter.topic === "string"
        ? frontmatter.topic.trim()
        : "",
    prerequisites: relationshipList(frontmatter.prerequisites),
    related: relationshipList(frontmatter.related),
  }

  // OSC_QOD_CANONICAL_CALLOUTS_V1: Keep source-defined relationships
  // available in the rendered QOD and in the canonical QOD graph.
  if (/^> \[![^\]]+\] (?:Review First|Explore Also|Builds? Toward)\s*$/m.test(source)) {
    qodWithManualRelationshipCallouts.add(slug)
  }

  qodByName.set(name.toLowerCase(), entry)
  qodBySlug.set(slug, entry)
}

// Reverse prerequisite map:
//
// If QOD B lists QOD A as a prerequisite,
// QOD A automatically displays QOD B under "Builds Toward".
//
// This means we only maintain the prerequisite relationship once.
const buildsToward = new Map<string, Set<string>>()

// Related relationships are automatically treated as two-way.
//
// The frontmatter property remains:
//
// related:
//
// Students see this relationship as:
//
// Explore Also
const relatedBothWays = new Map<string, Set<string>>()

function addToMap(
  map: Map<string, Set<string>>,
  key: string,
  value: string,
) {
  if (!map.has(key)) {
    map.set(key, new Set())
  }

  map.get(key)!.add(value)
}

for (const entry of qodBySlug.values()) {
  for (const prerequisiteName of entry.prerequisites) {
    const prerequisite = qodByName.get(
      prerequisiteName.toLowerCase(),
    )

    if (prerequisite) {
      addToMap(
        buildsToward,
        prerequisite.slug,
        entry.slug,
      )
    }
  }

  for (const relatedName of entry.related) {
    const related = qodByName.get(
      relatedName.toLowerCase(),
    )

    if (related) {
      addToMap(
        relatedBothWays,
        entry.slug,
        related.slug,
      )

      addToMap(
        relatedBothWays,
        related.slug,
        entry.slug,
      )
    }
  }
}

// BEGIN OSCULATORIUM PRIMARY NAVIGATION
componentRegistry.setOptionOverrides("@quartz-community/explorer", {
  filterFn: (node: any) => node.slugSegment !== "tags",

  mapFn: (node: any) => {
    if ((node.slugSegments?.length ?? 0) !== 0) return

    const rootChildren = Array.isArray(node.children)
      ? node.children
      : []

    const qod = rootChildren.find(
      (child: any) =>
        !child.isFolder &&
        child.slugSegment?.toLowerCase() === "qod",
    )

    const math = rootChildren.find(
      (child: any) =>
        child.isFolder &&
        child.slugSegment?.toLowerCase() === "math",
    )

    const learningPath = math?.children?.find(
      (child: any) =>
        !child.isFolder &&
        child.slugSegment?.toLowerCase() === "qod-map",
    )

    const faq = rootChildren.find(
      (child: any) =>
        !child.isFolder &&
        child.slugSegment?.toLowerCase() ===
          "frequently-asked-questions",
    )

    const about = rootChildren.find(
      (child: any) =>
        !child.isFolder &&
        child.slugSegment?.toLowerCase() === "about",
    )

    if (!qod || !learningPath || !faq || !about) {
      return
    }

    qod.displayName = "QOD"
    learningPath.displayName = "Learning Path"
    faq.displayName = "FAQ"
    about.displayName = "About"

    node.children = [
      qod,
      learningPath,
      faq,
      about,
    ]
  },

  sortFn: (
    a: { displayName: string },
    b: { displayName: string },
  ) => {
    const preferredOrder = [
      "qod",
      "learning path",
      "faq",
      "about",
    ]

    const aName = a.displayName.toLowerCase()
    const bName = b.displayName.toLowerCase()

    const aPriority = preferredOrder.indexOf(aName)
    const bPriority = preferredOrder.indexOf(bName)

    if (aPriority !== -1 && bPriority !== -1) {
      return aPriority - bPriority
    }
    if (aPriority !== -1) return -1
    if (bPriority !== -1) return 1

    return a.displayName.localeCompare(
      b.displayName,
      undefined,
      {
        numeric: true,
        sensitivity: "base",
      },
    )
  },
})
// END OSCULATORIUM PRIMARY NAVIGATION

const config = await loadQuartzConfig()

// ------------------------------------------------------------
// QOD SOLUTION VISIBILITY
// ------------------------------------------------------------
//
// Standalone QOD behaviour:
//
// show_solution: false
//   -> keep the rendered solution inside an inert <template>.
//      It remains invisible on the standalone QOD page.
//
// show_solution: true (or omitted)
//   -> render the solution normally.
//
// The hidden template allows the QOD Learning Path to offer the
// existing solution as a nested collapsible without changing the
// standalone QOD page's visible behaviour.
//
config.plugins.transformers.push({
  name: "QodSolutionVisibility",

  htmlPlugins() {
    return [
      () => (tree: any, file: any) => {
        const frontmatter = file.data.frontmatter

        if (frontmatter?.type !== "qod") {
          return
        }

        const children = tree.children ?? []

        const getText = (node: any): string => {
          if (node?.type === "text") {
            return String(node.value ?? "")
          }

          return (node?.children ?? [])
            .map(getText)
            .join("")
        }

        const solutionHeadingIndex = children.findIndex(
          (node: any) =>
            node?.type === "element" &&
            node?.tagName === "h2" &&
            getText(node).trim().toLowerCase() === "solution",
        )

        if (solutionHeadingIndex === -1) {
          return
        }

        const solutionNodes = children.splice(
          solutionHeadingIndex,
        )

        // The nested solution control supplies its own heading.
        solutionNodes.shift()

        const markSolutionCallout = (
          node: any,
        ) => {
          if (node?.type === "element") {
            const classes =
              node.properties?.className

            if (
              Array.isArray(classes) &&
              classes.includes("callout") &&
              !classes.includes(
                "qod-solution-source",
              )
            ) {
              classes.push(
                "qod-solution-source",
              )
            }
          }

          for (
            const child of
            node?.children ?? []
          ) {
            markSolutionCallout(child)
          }
        }

        for (const node of solutionNodes) {
          markSolutionCallout(node)
        }

        if (
          frontmatter?.show_solution === false
        ) {
          children.push({
            type: "element",
            tagName: "template",
            properties: {
              className: [
                "qod-hidden-solution-source",
              ],
            },
            children: solutionNodes,
          })

          return
        }

        children.push(...solutionNodes)
      },
    ]
  },
} as any)
// ------------------------------------------------------------
// QOD RELATIONSHIP DISPLAY
// ------------------------------------------------------------
//
// Internal Obsidian properties:
//
// prerequisites:
// related:
//
// Student-facing labels:
//
// Review First
// Explore Also
// Builds Toward
//
// Builds Toward is generated automatically from incoming
// prerequisite links.
//
// Related links are displayed automatically in both directions.
config.plugins.transformers.push({
  name: "QodRelationships",

  htmlPlugins() {
    return [
      () => (tree: any, file: any) => {
        const currentSlug = String(file.data.slug ?? "")
        const currentQod = qodBySlug.get(currentSlug)

        if (!currentQod) return

        // OSC_QOD_CANONICAL_CALLOUTS_V1: When the QOD already includes
        // Review First / Explore Also / Build Toward callouts, do not
        // append a duplicate "Explore this idea" relationship grid.
        // QODs without manual callouts retain the generated grid.
        if (qodWithManualRelationshipCallouts.has(currentSlug)) return

        const prerequisiteSlugs = currentQod.prerequisites
          .map((name) =>
            qodByName.get(name.toLowerCase())?.slug,
          )
          .filter((slug): slug is string => Boolean(slug))

        const relatedSlugs = [
          ...(relatedBothWays.get(currentSlug) ?? []),
        ]

        const buildsTowardSlugs = [
          ...(buildsToward.get(currentSlug) ?? []),
        ]

        if (
          prerequisiteSlugs.length === 0 &&
          relatedSlugs.length === 0 &&
          buildsTowardSlugs.length === 0
        ) {
          return
        }

        const root = pathToRoot(currentSlug as any)

        const makeLink = (targetSlug: string) => {
          const target = qodBySlug.get(targetSlug)

          if (!target) return null

          const courseBadges = target.courses.map((course) => ({
            type: "element",
            tagName: "span",
            properties: {
              className: ["qod-course-badge"],
            },
            children: [
              {
                type: "text",
                value: course,
              },
            ],
          }))

          const children: any[] = [
            {
              type: "element",
              tagName: "a",
              properties: {
                href: `${root}/${target.slug}`,
                className: ["qod-relationship-link"],
              },
              children: [
                {
                  type: "text",
                  value: target.name,
                },
              ],
            },
          ]

          if (courseBadges.length > 0) {
            children.push({
              type: "element",
              tagName: "div",
              properties: {
                className: ["qod-course-list"],
              },
              children: courseBadges,
            })
          }

          return {
            type: "element",
            tagName: "li",
            properties: {
              className: ["qod-relationship-item"],
            },
            children,
          }
        }

        const makeGroup = (
          heading: string,
          description: string,
          targetSlugs: string[],
          className: string,
        ) => {
          const links = targetSlugs
            .map(makeLink)
            .filter(Boolean)

          if (links.length === 0) return null

          return {
            type: "element",
            tagName: "div",
            properties: {
              className: [
                "qod-relationship-card",
                className,
              ],
            },
            children: [
              {
                type: "element",
                tagName: "h3",
                properties: {},
                children: [
                  {
                    type: "text",
                    value: heading,
                  },
                ],
              },
              {
                type: "element",
                tagName: "p",
                properties: {
                  className: ["qod-relationship-description"],
                },
                children: [
                  {
                    type: "text",
                    value: description,
                  },
                ],
              },
              {
                type: "element",
                tagName: "ul",
                properties: {
                  className: ["qod-relationship-list"],
                },
                children: links,
              },
            ],
          }
        }

        const groups = [
          makeGroup(
            "Review First",
            "These questions practise skills you may need for this QOD.",
            prerequisiteSlugs,
            "review-first",
          ),

          makeGroup(
            "Explore Also",
            "These questions connect to the same mathematical ideas.",
            relatedSlugs,
            "explore-also",
          ),

          makeGroup(
            "Builds Toward",
            "These questions build on what you are practising here.",
            buildsTowardSlugs,
            "builds-toward",
          ),
        ].filter(Boolean) as any[]

        const relationshipSection = {
          type: "element",
          tagName: "section",
          properties: {
            className: ["qod-relationships"],
          },
          children: [
            {
              type: "element",
              tagName: "hr",
              properties: {},
              children: [],
            },
            {
              type: "element",
              tagName: "h2",
              properties: {},
              children: [
                {
                  type: "text",
                  value: "Explore this idea",
                },
              ],
            },
            {
              type: "element",
              tagName: "div",
              properties: {
                className: ["qod-relationship-grid"],
              },
              children: groups,
            },
          ],
        }
        // Keep the immediate QOD flow together:
        //
        // Question
        // Solution
        // Explore this idea
        //
        // If no solution exists, this simply follows the Question.
        tree.children.push(relationshipSection)
      },
    ]
  },
} as any)


// ------------------------------------------------------------
// QOD LEARNING PATH
// ------------------------------------------------------------
//
// Students choose a course and topic, then receive one ordered
// progression from foundational QODs toward more advanced QODs.
//
// Ordering is based primarily on the canonical QOD relationship
// graph (Review First / Build Toward). QOD numbers are used only
// by the browser as a deterministic tie-breaker for questions at
// the same prerequisite depth.
//
config.plugins.transformers.push({
  name: "QodMap",

  htmlPlugins() {
    return [
      () => (tree: any, file: any) => {
        const currentSlug = String(file.data.slug ?? "")
        const frontmatter = file.data.frontmatter

        if (
          frontmatter?.type !== "qod-map" &&
          currentSlug !== "math/qod-map"
        ) {
          return
        }

        const liveQods =
          loadCanonicalQodGraphEntries()
            .filter(
              (entry) =>
                !entry.slug
                  .toLowerCase()
                  .includes("backup"),
            )
            .sort((a, b) =>
              a.name.localeCompare(
                b.name,
                undefined,
                { numeric: true },
              ),
            )

        if (liveQods.length === 0) return

        const liveByName = new Map(
          liveQods.map((entry) => [
            entry.name.toLowerCase(),
            entry,
          ]),
        )

        const prerequisitesBySlug =
          new Map<string, Set<string>>(
            liveQods.map((entry) => [
              entry.slug,
              new Set<string>(),
            ]),
          )

        const addDirected = (
          prerequisiteSlug: string,
          laterSlug: string,
        ) => {
          if (
            !prerequisiteSlug ||
            !laterSlug ||
            prerequisiteSlug === laterSlug ||
            !prerequisitesBySlug.has(
              prerequisiteSlug,
            ) ||
            !prerequisitesBySlug.has(
              laterSlug,
            )
          ) {
            return
          }

          prerequisitesBySlug
            .get(laterSlug)!
            .add(prerequisiteSlug)
        }

        for (const entry of liveQods) {
          for (
            const prerequisiteName of
            entry.reviewFirst
          ) {
            const prerequisite =
              liveByName.get(
                prerequisiteName.toLowerCase(),
              )

            if (prerequisite) {
              addDirected(
                prerequisite.slug,
                entry.slug,
              )
            }
          }

          for (
            const laterName of
            entry.buildToward
          ) {
            const later =
              liveByName.get(
                laterName.toLowerCase(),
              )

            if (later) {
              addDirected(
                entry.slug,
                later.slug,
              )
            }
          }
        }

        const depthMemo =
          new Map<string, number>()

        const learningDepth = (
          slug: string,
          visiting = new Set<string>(),
        ): number => {
          const cached = depthMemo.get(slug)
          if (cached !== undefined) {
            return cached
          }

          if (visiting.has(slug)) {
            return 0
          }

          const next = new Set(visiting)
          next.add(slug)

          const parents = [
            ...(
              prerequisitesBySlug.get(slug) ??
              new Set<string>()
            ),
          ]

          const depth =
            parents.length === 0
              ? 0
              : Math.max(
                  ...parents.map(
                    (parentSlug) =>
                      learningDepth(
                        parentSlug,
                        next,
                      ) + 1,
                  ),
                )

          depthMemo.set(slug, depth)
          return depth
        }

        const root =
          pathToRoot(currentSlug as any)

        const qodItems = liveQods.map(
          (entry) => {
            const reviewFirst =
              entry.reviewFirst.filter(
                (name) =>
                  liveByName.has(
                    name.toLowerCase(),
                  ),
              )

            const itemChildren: any[] = [
              {
                type: "element",
                tagName: "a",
                properties: {
                  href: `${root}/${entry.slug}`,
                  className: [
                    "qod-learning-path-link",
                  ],
                },
                children: [
                  {
                    type: "element",
                    tagName: "span",
                    properties: {
                      className: [
                        "qod-learning-step",
                      ],
                      ariaHidden: "true",
                    },
                    children: [
                      {
                        type: "element",
                        tagName: "span",
                        properties: {
                          className: [
                            "qod-learning-step-number",
                          ],
                        },
                        children: [],
                      },
                    ],
                  },
                  {
                    type: "element",
                    tagName: "span",
                    properties: {
                      className: [
                        "qod-learning-path-main",
                      ],
                    },
                    children: [
                      {
                        type: "element",
                        tagName: "span",
                        properties: {
                          className: [
                            "qod-learning-path-title",
                          ],
                        },
                        children: [
                          {
                            type: "text",
                            value: entry.name,
                          },
                        ],
                      },
                      {
                        type: "element",
                        tagName: "span",
                        properties: {
                          className: [
                            "qod-learning-path-status",
                          ],
                        },
                        children: [],
                      },
                    ],
                  },
                ],
              },
            ]

            if (reviewFirst.length > 0) {
              itemChildren.push({
                type: "element",
                tagName: "div",
                properties: {
                  className: [
                    "qod-learning-review-first",
                  ],
                },
                children: [
                  {
                    type: "text",
                    value:
                      `Review first: ${reviewFirst.join(", ")}`,
                  },
                ],
              })
            }

            return {
              type: "element",
              tagName: "li",
              properties: {
                className: [
                  "qod-learning-path-item",
                ],
                hidden: true,
                "data-qod-slug": entry.slug,
                "data-qod-name": entry.name,
                "data-qod-courses":
                  entry.courses.join("|"),
                "data-qod-topic": entry.topic,
                "data-qod-learning-order":
                  entry.learningOrder === null
                    ? ""
                    : String(entry.learningOrder),
                "data-qod-review-first":
                  entry.reviewFirst.join("|"),
                "data-qod-build-toward":
                  entry.buildToward.join("|"),
                "data-qod-depth":
                  String(
                    learningDepth(entry.slug),
                  ),
              },
              children: itemChildren,
            }
          },
        )

        const filterControls = {
          type: "element",
          tagName: "div",
          properties: {
            className: ["qod-map-filters"],
          },
          children: [
            {
              type: "element",
              tagName: "label",
              properties: {
                className: ["qod-map-filter"],
              },
              children: [
                {
                  type: "element",
                  tagName: "span",
                  properties: {},
                  children: [
                    {
                      type: "text",
                      value: "Course",
                    },
                  ],
                },
                {
                  type: "element",
                  tagName: "select",
                  properties: {
                    id: "qod-map-course-filter",
                    className: ["qod-map-select"],
                  },
                  children: [
                    {
                      type: "element",
                      tagName: "option",
                      properties: {
                        value: "",
                      },
                      children: [
                        {
                          type: "text",
                          value:
                            "Choose a course",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              type: "element",
              tagName: "label",
              properties: {
                className: ["qod-map-filter"],
              },
              children: [
                {
                  type: "element",
                  tagName: "span",
                  properties: {},
                  children: [
                    {
                      type: "text",
                      value: "Topic",
                    },
                  ],
                },
                {
                  type: "element",
                  tagName: "select",
                  properties: {
                    id: "qod-map-topic-filter",
                    className: ["qod-map-select"],
                    disabled: true,
                  },
                  children: [
                    {
                      type: "element",
                      tagName: "option",
                      properties: {
                        value: "",
                      },
                      children: [
                        {
                          type: "text",
                          value:
                            "Choose a topic",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              type: "element",
              tagName: "button",
              properties: {
                id: "qod-map-reset",
                type: "button",
                className: ["qod-map-reset"],
                disabled: true,
              },
              children: [
                {
                  type: "text",
                  value: "Reset",
                },
              ],
            },
            {
              type: "element",
              tagName: "span",
              properties: {
                id: "qod-map-count",
                className: ["qod-map-count"],
              },
              children: [
                {
                  type: "text",
                  value:
                    `${liveQods.length} QODs in bank`,
                },
              ],
            },
          ],
        }

        const mapSection = {
          type: "element",
          tagName: "section",
          properties: {
            className: ["qod-map-section"],
          },
          children: [
            {
              type: "element",
              tagName: "h2",
              properties: {},
              children: [
                {
                  type: "text",
                  value: "Build Your Learning Path",
                },
              ],
            },
            {
              type: "element",
              tagName: "p",
              properties: {},
              children: [
                {
                  type: "text",
                  value:
                    "Choose a course and topic to generate a recommended progression from foundational QODs to more advanced questions.",
                },
              ],
            },
            filterControls,
            {
              type: "element",
              tagName: "div",
              properties: {
                className: [
                  "qod-map-selection-prompt",
                ],
                id: "qod-learning-path-prompt",
              },
              children: [
                {
                  type: "element",
                  tagName: "strong",
                  properties: {},
                  children: [
                    {
                      type: "text",
                      value:
                        "Choose a course and a topic to generate your learning path.",
                    },
                  ],
                },
                {
                  type: "element",
                  tagName: "span",
                  properties: {},
                  children: [
                    {
                      type: "text",
                      value:
                        "Questions are ordered from foundational to more advanced using their prerequisite relationships.",
                    },
                  ],
                },
              ],
            },
            {
              type: "element",
              tagName: "div",
              properties: {
                className: [
                  "qod-learning-path-results",
                ],
                id: "qod-learning-path-results",
                hidden: true,
              },
              children: [
                {
                  type: "element",
                  tagName: "div",
                  properties: {
                    className: [
                      "qod-learning-path-heading",
                    ],
                  },
                  children: [
                    {
                      type: "element",
                      tagName: "h3",
                      properties: {},
                      children: [
                        {
                          type: "text",
                          value:
                            "Recommended progression",
                        },
                      ],
                    },
                    {
                      type: "element",
                      tagName: "p",
                      properties: {},
                      children: [
                        {
                          type: "text",
                          value:
                            "Complete the QODs in this order.",
                        },
                      ],
                    },
                  ],
                },
                {
                  type: "element",
                  tagName: "ol",
                  properties: {
                    className: [
                      "qod-learning-path-list",
                    ],
                    id: "qod-learning-path-list",
                  },
                  children: qodItems,
                },
              ],
            },
            {
              type: "element",
              tagName: "div",
              properties: {
                className: [
                  "qod-learning-path-empty",
                ],
                id: "qod-learning-path-empty",
                hidden: true,
              },
              children: [
                {
                  type: "text",
                  value:
                    "No QODs currently match this course and topic.",
                },
              ],
            },
            {
              type: "element",
              tagName: "script",
              properties: {
                src:
                  `${root}/static/qod-map-filter.js`,
              },
              children: [],
            },
          ],
        }

        tree.children.push(mapSection)
      },
    ]
  },
} as any)
//
// ------------------------------------------------------------
// Internal navigation should open pages at the top.
// Anchor links and browser Back/Forward remain unaffected.
// ------------------------------------------------------------
//


//
// ------------------------------------------------------------
// Global page-scroll behaviour
//
// Ordinary internal page navigation starts at the top.
// Explicit #anchor navigation remains untouched.
// Browser Back/Forward may restore its previous position.
// ------------------------------------------------------------
//
config.plugins.transformers.push({
  name: "ForceTopNavigation",

  externalResources() {
    return {
      js: [
        {
          loadTime: "beforeDOMReady",
          contentType: "inline",
          spaPreserve: true,
          script: `
(() => {
  const navEntry =
    performance.getEntriesByType("navigation")[0]

  const navType =
    navEntry?.type || "navigate"

  const hasHash =
    window.location.hash.length > 0

  const isBackForward =
    navType === "back_forward"

  if (
    "scrollRestoration" in history
  ) {
    history.scrollRestoration =
      hasHash || isBackForward
        ? "auto"
        : "manual"
  }

  if (hasHash || isBackForward) {
    return
  }

  const forceTop = () => {
    window.scrollTo(0, 0)

    document.documentElement.scrollTop = 0

    if (document.body) {
      document.body.scrollTop = 0
    }
  }

  // Run before layout.
  forceTop()

  // Also run at the key browser restoration stages.
  document.addEventListener(
    "DOMContentLoaded",
    forceTop,
    { once: true }
  )

  window.addEventListener(
    "load",
    () => {
      forceTop()

      requestAnimationFrame(() => {
        forceTop()

        requestAnimationFrame(
          forceTop
        )
      })
    },
    { once: true }
  )

  window.addEventListener(
    "pageshow",
    forceTop,
    { once: true }
  )
})()
`,
        },
      ],
    }
  },
} as any)
// ------------------------------------------------------------
// QOD GRAPH PAGE
// ------------------------------------------------------------
//
// CANONICAL QOD GRAPH SCHEMA
//
// The live QOD website uses:
//   course:
// and three rendered callout sections:
//   Review First
//   Explore Also
//   Build Toward
//
// The graph must read those published-QOD fields directly.
// It must NOT depend on the retired frontmatter keys
// courses / prerequisites / related.
//
type QodGraphEntry = {
  name: string
  slug: string
  courses: string[]
  topic: string
  learningOrder: number | null
  reviewFirst: string[]
  exploreAlso: string[]
  buildToward: string[]
}

function qodGraphCalloutTargets(
  source: string,
  label: string,
): string[] {
  const escapedLabel = label.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&",
  )

  const marker = new RegExp(
    `^> \\[![^\\]]+\\] ${escapedLabel}\\s*$`,
    "m",
  )

  const match = marker.exec(source)
  if (!match) return []

  const rest = source.slice(
    match.index + match[0].length,
  )

  const lines = rest.split(/\r?\n/)
  const calloutLines: string[] = []
  let sawQuotedLine = false

  for (const line of lines) {
    if (line.startsWith(">")) {
      calloutLines.push(line)
      sawQuotedLine = true
      continue
    }

    if (line.trim() === "") {
      // Blank lines are harmless inside/between callout lines.
      continue
    }

    // The first nonblank, non-callout line terminates this block.
    break
  }

  if (!sawQuotedLine) return []

  const targets: string[] = []
  const joined = calloutLines.join("\n")

  for (
    const link of joined.matchAll(
      /\[\[([^\]]+)\]\]/g,
    )
  ) {
    let target = link[1].split("|")[0] ?? ""
    target = target.split("#")[0] ?? target
    target = target.trim().replace(/\\/g, "/")
    target = path.posix.basename(target)
    target = target.replace(/\.md$/i, "")

    if (target) {
      targets.push(target)
    }
  }

  return [...new Set(targets)]
}

function loadCanonicalQodGraphEntries(): QodGraphEntry[] {
  const entries: QodGraphEntry[] = []

  for (const filePath of getMarkdownFiles(QOD_ROOT)) {
    const source = fs.readFileSync(
      filePath,
      "utf8",
    )

    const frontmatter =
      extractFrontmatter(source)

    if (frontmatter?.type !== "qod") {
      continue
    }

    const relativePath = path
      .relative(CONTENT_ROOT, filePath)
      .split(path.sep)
      .join("/")

    entries.push({
      name: path.basename(filePath, ".md"),
      slug: slugifyFilePath(
        relativePath as any,
        true,
      ) as string,
      courses: stringList(
        frontmatter.course ??
          frontmatter.courses,
      ),
      topic:
        typeof frontmatter.topic === "string"
          ? frontmatter.topic.trim()
          : "",
      learningOrder:
        typeof frontmatter.learning_order === "number"
          ? frontmatter.learning_order
          : null,
      reviewFirst: qodGraphCalloutTargets(
        source,
        "Review First",
      ),
      exploreAlso: qodGraphCalloutTargets(
        source,
        "Explore Also",
      ),
      buildToward: qodGraphCalloutTargets(
        source,
        "Build Toward",
      ),
    })
  }

  return entries
}

config.plugins.transformers.push({
  name: "QodGraphPage",

  htmlPlugins() {
    const liveQods =
      loadCanonicalQodGraphEntries().filter(
        (entry) =>
          !entry.slug
            .toLowerCase()
            .includes("backup"),
      )

    const liveByName = new Map(
      liveQods.map((entry) => [
        entry.name.toLowerCase(),
        entry,
      ]),
    )

    const graphNodes = liveQods.map(
      (entry) => ({
        id: entry.slug,
        name: entry.name,
        courses: entry.courses,
        url: `./${entry.slug}`,
      }),
    )

    const graphLinks: Array<{
      source: string
      target: string
      type: "prerequisite" | "related"
    }> = []

    const directedSeen = new Set<string>()
    const relatedSeen = new Set<string>()

    const addDirected = (
      source: string,
      target: string,
    ) => {
      if (
        !source ||
        !target ||
        source === target
      ) {
        return
      }

      const key = `${source}::${target}`

      if (directedSeen.has(key)) return
      directedSeen.add(key)

      graphLinks.push({
        source,
        target,
        type: "prerequisite",
      })
    }

    const addRelated = (
      first: string,
      second: string,
    ) => {
      if (
        !first ||
        !second ||
        first === second
      ) {
        return
      }

      const pair = [first, second].sort()
      const key = pair.join("::")

      if (relatedSeen.has(key)) return
      relatedSeen.add(key)

      graphLinks.push({
        source: pair[0],
        target: pair[1],
        type: "related",
      })
    }

    for (const entry of liveQods) {
      // Review First:
      // prerequisite QOD -> current QOD
      for (
        const prerequisiteName of
        entry.reviewFirst
      ) {
        const prerequisite =
          liveByName.get(
            prerequisiteName.toLowerCase(),
          )

        if (prerequisite) {
          addDirected(
            prerequisite.slug,
            entry.slug,
          )
        }
      }

      // Build Toward:
      // current QOD -> later QOD
      //
      // These often mirror another page's Review First.
      // addDirected() deduplicates the same edge.
      for (
        const laterName of entry.buildToward
      ) {
        const later =
          liveByName.get(
            laterName.toLowerCase(),
          )

        if (later) {
          addDirected(
            entry.slug,
            later.slug,
          )
        }
      }

      // Explore Also:
      // undirected conceptual relationship.
      for (
        const relatedName of entry.exploreAlso
      ) {
        const related =
          liveByName.get(
            relatedName.toLowerCase(),
          )

        if (related) {
          addRelated(
            entry.slug,
            related.slug,
          )
        }
      }
    }

    const graphPayload = encodeURIComponent(
      JSON.stringify({
        nodes: graphNodes,
        links: graphLinks,
      }),
    )

    return [
      () => (tree: any, file: any) => {
        const currentSlug =
          String(file.data.slug ?? "")

        if (currentSlug !== "qod-graph") {
          return
        }

        tree.children = [
          {
            type: "element",
            tagName: "div",
            properties: {
              className: ["qod-graph-page"],
              "data-qod-graph":
                graphPayload,
            },
            children: [
              {
                type: "element",
                tagName: "p",
                properties: {
                  className: [
                    "qod-graph-intro",
                  ],
                },
                children: [
                  {
                    type: "text",
                    value:
                      "Explore a universe of interconnected mathematical ideas. Each star represents a Question of the Day. Click a star to reveal its connections; double-click to open the question. On touchscreens, select a star and use Open QOD. Drag, pan, and zoom to explore.",
                  },
                ],
              },

              {
                type: "element",
                tagName: "div",
                properties: {
                  className: [
                    "qod-graph-meta",
                  ],
                },
                children: [
                  {
                    type: "element",
                    tagName: "span",
                    properties: {
                      className: [
                        "qod-graph-count",
                      ],
                    },
                    children: [],
                  },
                ],
              },

              {
                type: "element",
                tagName: "div",
                properties: {
                  className: [
                    "qod-graph-toolbar",
                  ],
                },
                children: [],
              },

              {
                type: "element",
                tagName: "div",
                properties: {
                  className: [
                    "qod-graph-viewport",
                  ],
                },
                children: [
                  {
                    type: "element",
                    tagName: "canvas",
                    properties: {
                      className: [
                        "qod-graph-canvas",
                      ],
                    },
                    children: [],
                  },

                  {
                    type: "element",
                    tagName: "div",
                    properties: {
                      className: [
                        "qod-graph-tooltip",
                      ],
                      hidden: true,
                    },
                    children: [],
                  },
                ],
              },

              {
                type: "element",
                tagName: "p",
                properties: {
                  className: [
                    "qod-graph-status",
                  ],
                },
                children: [
                  {
                    type: "text",
                    value:
                      "Loading the QOD graph…",
                  },
                ],
              },
            ],
          },
        ]
      },
    ]
  },

  externalResources() {
    return {
      js: [
        {
          script: fs.readFileSync(
            path.resolve(
              "quartz/static/qod-graph.js",
            ),
            "utf8",
          ),
          loadTime: "afterDOMReady",
          contentType: "inline",
        },
      ],

      css: [
        {
          content: fs.readFileSync(
            path.resolve(
              "quartz/styles/qod-graph.scss",
            ),
            "utf8",
          ),
          inline: true,
        },
      ],
    }
  },
} as any)



// BEGIN OSC-QOD-PRESENTATION-V1
// Install one reusable classroom presentation button on every published QOD.
// Question content stays on its original page. The overlay is client-only.
config.plugins.transformers.push({
  name: "QodPresentationMode",

  htmlPlugins() {
    return [
      () => (tree: any, file: any) => {
        const frontmatter = file.data.frontmatter
        if (frontmatter?.type !== "qod") return

        const children = tree.children ?? (tree.children = [])
        // The page already has a Quartz article title. Remove only a matching
        // opening Markdown H1 from the published QOD, not from the Obsidian vault.
        const plainText = (node: any): string =>
          node?.type === "text"
            ? String(node.value ?? "")
            : (node?.children ?? []).map(plainText).join("")
        const normalizeTitle = (value: string) =>
          value.normalize("NFKC")
            .replace(/[\u2010-\u2015\u2212]/g, "-")
            .replace(/\s+/g, " ")
            .trim()
            .toLowerCase()
        const firstElementIndex = children.findIndex((node: any) => node?.type === "element")
        const firstElement = children[firstElementIndex]
        const pageTitle = String(
          frontmatter.title ?? path.basename(String(file.path ?? file.data.slug ?? ""), ".md"),
        )
        if (firstElement?.tagName === "h1" &&
          normalizeTitle(plainText(firstElement)) === normalizeTitle(pageTitle)) {
          children.splice(firstElementIndex, 1)
        }

        if (children.some((node: any) =>
          node?.type === "element" &&
          Array.isArray(node.properties?.className) &&
          node.properties.className.includes("qod-present-trigger")
        )) return

        children.unshift({
          type: "element",
          tagName: "button",
          properties: {
            type: "button",
            className: ["qod-present-trigger"],
            "data-qod-presentation-trigger": "true",
            "data-qod-solution-allowed": frontmatter.show_solution === false
              ? "false" : "true",
            "aria-label": "Open presentation mode",
          },
          children: [
            { type: "text", value: "Presentation mode" },
          ],
        })
      },
    ]
  },

  externalResources() {
    return {
      js: [{
        script: qodToolbarPresentationScript(fs.readFileSync(path.resolve("quartz/static/qod-presentation.js"), "utf8")),
        loadTime: "afterDOMReady",
        contentType: "inline",
      }],
      css: [{
        content: fs.readFileSync(
          path.resolve("quartz/styles/qod-presentation.scss"), "utf8",
        ),
        inline: true,
      }],
    }
  },
} as any)
// END OSC-QOD-PRESENTATION-V1

// BEGIN OSC-MENTAL-MATH-RACE-V1
// Browser-only worksheet creator; no questions are sent to a server.
config.plugins.transformers.push({
  name: "MentalMathRaceGenerator",
  htmlPlugins() {
    return [() => (tree: any, file: any) => {
      if (file.data.frontmatter?.type !== "mental-math-race") return
      const children = tree.children ?? (tree.children = [])
      if (children.some((node: any) =>
        node?.type === "element" &&
        Array.isArray(node.properties?.className) &&
        node.properties.className.includes("mmr-root")
      )) return
      children.push({
        type: "element",
        tagName: "div",
        properties: {
          className: ["mmr-root"],
          "data-mental-math-race": "true",
        },
        children: [],
      })
    }]
  },
  externalResources() {
    return {
      js: [{
        script: fs.readFileSync(path.resolve("quartz/static/mental-math-race.js"), "utf8"),
        loadTime: "afterDOMReady",
        contentType: "inline",
      }],
      css: [{
        content: fs.readFileSync(path.resolve("quartz/styles/mental-math-race.scss"), "utf8"),
        inline: true,
      }],
    }
  },
} as any)
// END OSC-MENTAL-MATH-RACE-V1

// BEGIN OSC-QOD-METADATA-TOOLBAR-V3
// Keep the existing overlay, but use a real flex toolbar and icon-only trigger.
function qodToolbarPresentationScript(source: string): string {
  const pairs = [
    ['let node = trigger.nextSibling', 'let node = (trigger.closest(".qod-page-meta") ?? trigger).nextSibling'],
    ['const article = trigger.parentElement', 'const article = (trigger.closest(".qod-page-meta") ?? trigger).parentElement'],
  ]
  for (const [before, after] of pairs) {
    if (source.split(before).length !== 2) throw new Error("Unexpected Presentation Mode source: " + before)
    source = source.replace(before, after)
  }
  return source
}
config.plugins.transformers.push({
  name: "QodMetadataToolbar",
  htmlPlugins() {
    return [() => (tree: any, file: any) => {
      const fm = file.data.frontmatter
      if (fm?.type !== "qod") return
      const children = tree.children ?? (tree.children = [])
      if (children.some((node: any) => node?.properties?.className?.includes("qod-page-meta"))) return
      const courses = [...new Set((Array.isArray(fm.course) ? fm.course : [])
        .filter((value: any) => typeof value === "string")
        .map((value: any) => value.trim()).filter(Boolean))]
      const pills: any[] = []
      if (fm.diploma_ready === true) pills.push({
        type: "element", tagName: "span",
        properties: { className: ["qod-page-pill", "qod-page-pill-diploma"], title: "This question has been reviewed for diploma-style practice." },
        children: [{ type: "text", value: "Diploma Practice" }],
      })
      for (const course of courses) pills.push({
        type: "element", tagName: "span", properties: { className: ["qod-page-pill", "qod-page-pill-course"] },
        children: [{ type: "text", value: course }],
      })
      const triggerIndex = children.findIndex((node: any) => node?.tagName === "button" && node?.properties?.className?.includes("qod-present-trigger"))
      if (triggerIndex < 0 && !pills.length) return
      const toolbarChildren: any[] = [{
        type: "element", tagName: "div", properties: { className: ["qod-page-pills"], ...(pills.length ? { role: "group", ariaLabel: "Question classification" } : { ariaHidden: "true" }) }, children: pills,
      }]
      if (triggerIndex >= 0) {
        const trigger = children[triggerIndex]
        trigger.properties = { ...trigger.properties, title: "Open fullscreen presentation", ariaLabel: "Open fullscreen presentation", "aria-label": "Open fullscreen presentation" }
        trigger.children = [{
          type: "element", tagName: "svg",
          properties: { viewBox: "0 0 24 24", width: 16, height: 16, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", ariaHidden: "true", focusable: "false" },
          children: [{ type: "element", tagName: "path", properties: { d: "M8 3H3v5 M16 3h5v5 M21 16v5h-5 M3 16v5h5" }, children: [] }],
        }]
        toolbarChildren.push(trigger)
      }
      children.splice(Math.max(0, triggerIndex), triggerIndex >= 0 ? 1 : 0, {
        type: "element", tagName: "div", properties: { className: ["qod-page-meta"] }, children: toolbarChildren,
      })
    }]
  },
  externalResources() {
    return { css: [{ inline: true, content: `
      .qod-page-meta {
        display: flex !important; align-items: center; justify-content: space-between;
        gap: 0.55rem; width: 100%; box-sizing: border-box; margin: 0.35rem 0 0.85rem;
      }
      .qod-page-pills { display: flex; flex: 1 1 auto; flex-wrap: wrap; align-items: center; gap: 0.28rem; min-width: 0; }
      .qod-page-pill {
        display: inline-flex; align-items: center; max-width: 100%; box-sizing: border-box;
        padding: 0.12rem 0.45rem; border: 1px solid var(--lightgray); border-radius: 999px;
        background: var(--light); color: var(--darkgray); font-size: 0.72rem; font-weight: 600;
        line-height: 1.35; overflow-wrap: anywhere;
      }
      .qod-page-pill-diploma { color: var(--secondary); border-color: var(--secondary); background: var(--highlight); font-weight: 650; }
      .qod-page-meta > button.qod-present-trigger {
        display: inline-flex; flex: 0 0 auto; align-items: center; justify-content: center;
        box-sizing: border-box; width: 2.1rem; height: 1.75rem; min-width: 28px; min-height: 28px;
        margin: 0 0 0 auto; padding: 0; gap: 0; float: none; border-radius: 999px;
        color: var(--secondary); background: var(--light); border: 1px solid var(--lightgray);
      }
      .qod-page-meta > button.qod-present-trigger::before { content: none; }
      .qod-page-meta > button.qod-present-trigger > svg { display: block; width: 15px; height: 15px; margin: 0; }
      .qod-page-meta > button.qod-present-trigger:hover,
      .qod-page-meta > button.qod-present-trigger:focus-visible { border-color: var(--secondary); background: var(--highlight); }
      .qod-page-meta > button.qod-present-trigger:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
      .qod-inline-content .qod-page-meta, .qod-print-document .qod-page-meta { display: none !important; }
    ` }] }
  },
} as any)
// END OSC-QOD-METADATA-TOOLBAR-V3

// BEGIN OSC-QOD-RESPONSIVE-RELATIONSHIPS-V1
// Identify relationship callouts by exact title, even if the solution transformer marked them as solution-source.
config.plugins.transformers.push({
  name: "QodResponsiveRelationships",
  htmlPlugins() {
    return [() => (tree, file) => {
      if (file.data.frontmatter?.type !== "qod") return
      const children = tree.children ?? []
      const hasClass = (node, name) => Array.isArray(node?.properties?.className) && node.properties.className.includes(name)
      const plain = (node) => node?.type === "text" ? String(node.value ?? "") : (node?.children ?? []).map(plain).join("")
      const relationshipKind = (node) => {
        if (node?.type !== "element" || !hasClass(node, "callout")) return null
        const heading = (node.children ?? []).find(child => hasClass(child, "callout-title"))
        const title = (heading?.children ?? []).find(child => hasClass(child, "callout-title-inner")) ?? heading
        const label = plain(title).trim().replace(/\s+/g, " ").toLowerCase()
        if (label === "review first") return "review"
        if (label === "explore also") return "explore"
        if (label === "build toward" || label === "builds toward" || label === "build towards" || label === "builds towards") return "build"
        return null
      }
      const separator = node => (node?.type === "text" && !String(node.value ?? "").trim()) || (node?.type === "comment" && /^\s*QOD-RELATIONSHIP-SEPARATOR\s*$/.test(String(node.value ?? "")))
      for (let i = 0; i < children.length; i++) {
        const first = relationshipKind(children[i])
        if (!first) continue
        const seen = new Set([first])
        let last = i
        for (let j = i + 1; j < children.length; j++) {
          if (separator(children[j])) continue
          const kind = relationshipKind(children[j])
          if (!kind || seen.has(kind)) break
          seen.add(kind)
          last = j
        }
        if (seen.size < 2) continue
        const original = children.slice(i, last + 1)
        children.splice(i, original.length, {
          type: "element", tagName: "section",
          properties: { className: ["qod-relationships", "qod-relationship-columns"] },
          children: [{ type: "element", tagName: "div", properties: { className: ["qod-relationship-grid"] }, children: original }],
        })
      }
    }]
  },
} as any)
// END OSC-QOD-RESPONSIVE-RELATIONSHIPS-V1

// BEGIN OSC-DIPLOMA-COUNTDOWN-V1
config.plugins.transformers.push({
  name: "OscDiplomaCountdown",
  htmlPlugins() {
    return [() => (tree: any, file: any) => {
      const fm = file.data.frontmatter ?? {};
      const slug = String(file.data.slug ?? "").toLowerCase();
      const isHome = slug === "index";
      if (!isHome && fm.type !== "qod") return;
      const courses = stringList(fm.course ?? fm.courses).flatMap(c => {
        const m = c.normalize("NFKC").replace(/[\u2010-\u2015\u2212]/g, "-").match(/(?:^|\s)(30-[12])$/);
        return m ? [m[1]] : [];
      });
      if (!isHome && !courses.length) return;
      const children = tree.children ?? (tree.children = []);
      children.unshift({type:"element",tagName:"aside",properties:{className:["osc-diploma-countdown"],hidden:true,"data-osc-countdown":isHome?"home":"qod","data-courses":courses.join("|")},children:[]});
    }];
  },
  externalResources() {
    return {
      js: [{script:fs.readFileSync(path.resolve("quartz/static/diploma-countdown.js"),"utf8"),loadTime:"afterDOMReady",contentType:"inline"}],
      css: [{content:fs.readFileSync(path.resolve("quartz/static/diploma-countdown.css"),"utf8"),inline:true}],
    };
  },
} as any);
// END OSC-DIPLOMA-COUNTDOWN-V1
export default config

export const layout = await loadQuartzLayout()












