<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>XML Sitemap — Micro Padma Nusantara</title>
        <style>
          :root {
            --bg: #f8fafc;
            --card: #ffffff;
            --text: #0f172a;
            --muted: #64748b;
            --border: #e2e8f0;
            --primary: #2563eb;
            --primary-soft: #eff6ff;
          }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background: var(--bg);
            color: var(--text);
            line-height: 1.5;
          }
          .header {
            background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%);
            color: #ffffff;
            padding: 36px 24px;
          }
          .container {
            max-width: 1120px;
            margin: 0 auto;
          }
          .header h1 {
            margin: 0 0 8px;
            font-size: 26px;
            font-weight: 700;
            letter-spacing: -0.02em;
          }
          .header p {
            margin: 0;
            color: #cbd5e1;
            font-size: 14px;
          }
          .stats {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 18px;
          }
          .stat {
            background: rgba(255,255,255,0.12);
            border: 1px solid rgba(255,255,255,0.18);
            border-radius: 8px;
            padding: 8px 14px;
            font-size: 13px;
          }
          .main {
            padding: 28px 24px 48px;
          }
          .table-wrap {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 12px;
            overflow-x: auto;
            box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13.5px;
          }
          th {
            text-align: left;
            padding: 13px 16px;
            background: #f1f5f9;
            color: #334155;
            font-weight: 600;
            border-bottom: 1px solid var(--border);
            white-space: nowrap;
          }
          td {
            padding: 12px 16px;
            border-bottom: 1px solid var(--border);
            vertical-align: top;
          }
          tr:last-child td { border-bottom: none; }
          tr:hover td { background: #f8fafc; }
          a {
            color: var(--primary);
            text-decoration: none;
            word-break: break-all;
          }
          a:hover { text-decoration: underline; }
          .badge {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 600;
            background: var(--primary-soft);
            color: var(--primary);
            margin-right: 4px;
            margin-bottom: 4px;
          }
          .muted { color: var(--muted); white-space: nowrap; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="container">
            <h1>XML Sitemap — Micro Padma Nusantara</h1>
            <p>Indexable multilingual URLs (ID, EN, ZH) generated for Google Search Console and search engines.</p>
            <div class="stats">
              <div class="stat">
                Total URLs: <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong>
              </div>
              <div class="stat">
                Domain: <strong>https://mpnsolutions.my.id</strong>
              </div>
            </div>
          </div>
        </div>
        <div class="main">
          <div class="container">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>URL</th>
                    <th>Alternates (hreflang)</th>
                    <th>Priority</th>
                    <th>Change Freq</th>
                    <th>Last Modified</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:urlset/sitemap:url">
                    <tr>
                      <td>
                        <a href="{sitemap:loc}">
                          <xsl:value-of select="sitemap:loc"/>
                        </a>
                      </td>
                      <td>
                        <xsl:for-each select="xhtml:link">
                          <a class="badge" href="{@href}">
                            <xsl:value-of select="@hreflang"/>
                          </a>
                        </xsl:for-each>
                      </td>
                      <td class="muted">
                        <xsl:value-of select="sitemap:priority"/>
                      </td>
                      <td class="muted">
                        <xsl:value-of select="sitemap:changefreq"/>
                      </td>
                      <td class="muted">
                        <xsl:value-of select="substring(sitemap:lastmod, 1, 10)"/>
                      </td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
