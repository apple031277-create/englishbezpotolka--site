import Image from "next/image";
import { urlForImage } from "@/lib/sanity/image";

function dimensionsFromRef(ref) {
  // Sanity asset _ref: image-<id>-<width>x<height>-<format>
  const match = /-(\d+)x(\d+)-\w+$/.exec(ref || "");
  if (!match) return { width: 1200, height: 900 };
  return { width: Number(match[1]), height: Number(match[2]) };
}

export const portableTextComponents = {
  types: {
    image: ({ value }) => {
      const { width, height } = dimensionsFromRef(value?.asset?._ref);
      const url = urlForImage(value).width(1200).fit("max").url();
      return (
        <Image
          src={url}
          alt={value.alt || ""}
          width={width}
          height={height}
          sizes="(max-width: 720px) 100vw, 720px"
        />
      );
    },
    example: ({ value }) => (
      <div className={value.kind === "bad" ? "example-bad" : "example-good"}>
        {value.tag && <span className="tag">{value.tag}</span>}
        {value.text}
        {value.translation && (
          <>
            {" — "}
            <em>{value.translation}</em>
          </>
        )}
      </div>
    ),
    table: ({ value }) => (
      <div className="article-table-wrap">
        <table className="article-table">
          {value.caption && <caption>{value.caption}</caption>}
          {value.header && value.header.length > 0 && (
            <thead>
              <tr>
                {value.header.map((cell, i) => (
                  <th key={i}>{cell}</th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {(value.rows || []).map((row, i) => (
              <tr key={row._key || i}>
                {(row.cells || []).map((cell, j) =>
                  j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  block: {
    closingThought: ({ children }) => <p className="closing-thought">{children}</p>,
  },
  marks: {
    highlight: ({ children }) => <span className="text-highlight">{children}</span>,
  },
};
