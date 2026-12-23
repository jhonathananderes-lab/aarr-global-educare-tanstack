export type PageScript =
  | { kind: 'src'; src: string }
  | { kind: 'inline'; code: string }

export interface PageData {
  /** Original URL path, e.g. "/about-us/" */
  path: string
  /** Exact original <head> inner HTML */
  headHtml: string
  /** Exact original <body> attributes */
  bodyAttrs: Record<string, string>
  /** Exact original body markup, with executable <script> tags removed */
  contentHtml: string
  /** Executable scripts in original document order */
  scripts: PageScript[]
}
