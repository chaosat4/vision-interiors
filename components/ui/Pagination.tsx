import styles from "./Pagination.module.css";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  label?: string;
};

type PageItem = number | "ellipsis-start" | "ellipsis-end";

function buildPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const items: PageItem[] = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) {
    items.push("ellipsis-start");
  }

  for (let page = start; page <= end; page += 1) {
    items.push(page);
  }

  if (end < totalPages - 1) {
    items.push("ellipsis-end");
  }

  items.push(totalPages);

  return items;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  label = "Pagination",
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav aria-label={label} className={styles.pagination}>
      <button
        aria-label="Previous page"
        className={styles.step}
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        type="button"
      >
        <span aria-hidden>←</span> Prev
      </button>

      <ol className={styles.pages}>
        {buildPageItems(currentPage, totalPages).map((item) =>
          typeof item === "number" ? (
            <li key={item}>
              <button
                aria-current={item === currentPage ? "page" : undefined}
                aria-label={`Page ${item}`}
                className={styles.page}
                data-active={item === currentPage}
                onClick={() => onPageChange(item)}
                type="button"
              >
                {item}
              </button>
            </li>
          ) : (
            <li aria-hidden className={styles.ellipsis} key={item}>
              …
            </li>
          ),
        )}
      </ol>

      <button
        aria-label="Next page"
        className={styles.step}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        type="button"
      >
        Next <span aria-hidden>→</span>
      </button>
    </nav>
  );
}
