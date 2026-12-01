/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import type { Config } from 'dompurify'

import { HtmlContent } from '@/components/html-content'

const pricingHtmlOptions: Config = {
  ALLOWED_TAGS: [
    'p',
    'br',
    'strong',
    'b',
    'em',
    'i',
    'u',
    's',
    'small',
    'span',
    'div',
    'ul',
    'ol',
    'li',
    'table',
    'caption',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td',
    'h3',
    'h4',
    'hr',
  ],
  ALLOWED_ATTR: ['colspan', 'rowspan', 'scope'],
  ALLOW_DATA_ATTR: false,
  ALLOW_ARIA_ATTR: false,
}

export function PriceDisplayHtml(props: { content: string }) {
  return (
    <HtmlContent
      content={props.content}
      sanitizeOptions={pricingHtmlOptions}
      className='col-span-full min-w-0 overflow-x-auto text-sm break-words [&_table]:w-full [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2'
    />
  )
}
