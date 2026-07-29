import { CodeBlockProps } from './CodeBlock.types'

export default function CodeBlock({
  code,
  lang = 'python',
  className = '',
}: CodeBlockProps) {
  return (
    <div
      className={[
        'code-panel',
        'code-block',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      <div className="code-header">

        <div className="code-dots">

          <span />

          <span />

          <span className="active" />

        </div>


        <span className="code-language">
          {lang}
        </span>

      </div>


      <pre className="code">
      <code>
        {code}
      </code>
      </pre>

    </div>
  )
}