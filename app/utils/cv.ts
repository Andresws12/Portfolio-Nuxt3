const OWN_PROFILE = /^https:\/\/(github\.com|www\.linkedin\.com)\//

/** Body of a CV source (`cv/<locale>.html`) for the web page: no phone number, addresses as links. */
export function cvBody(html: string) {
  const body = /<body>([\s\S]*)<\/body>/.exec(html)?.[1] ?? ''
  return body
    .replace(/ \| \+\d[\d ]+(?= \|)/, '')
    .replace(/https:\/\/[^\s<|]*[^\s<|.]/g, (url) =>
      OWN_PROFILE.test(url)
        ? `<a href="${url}" rel="me noopener">${url}</a>`
        : `<a href="${url}">${url}</a>`,
    )
    .replace(/[\w.]+@[\w.]+\.\w+/, (email) => `<a href="mailto:${email}">${email}</a>`)
    .trim()
}
