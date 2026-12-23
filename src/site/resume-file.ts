/**
 * Name a resume after its file, the file name without its folder, its `.json` extension and its `(JsonResume)` marker.
 * @param file - the path of the resume file, with `/` or `\` separators
 * @returns the name, like `Romain Racamier-Lafon - CV - Développeur Web Lead Tech (2026)`
 */
export function resumeSlug(file: string) {
  const fileName = file.slice(Math.max(file.lastIndexOf('/'), file.lastIndexOf('\\')) + 1)
  return fileName
    .replace(/\.json$/u, '')
    .replace(/\s*\(JsonResume\)\s*/u, '')
    .trim()
}

/**
 * Tell where the CV of a language is published, next to the site pages, the pdf is named after the resume file.
 * @param lang - the language of the resume
 * @param slug - the name of the resume, see `resumeSlug`
 * @returns the html and pdf paths, relative to the site root, without a leading slash
 */
export function publishedFiles(lang: string, slug: string) {
  return { html: `${lang}/cv/index.html`, pdf: `${lang}/cv/${slug}.pdf` }
}
