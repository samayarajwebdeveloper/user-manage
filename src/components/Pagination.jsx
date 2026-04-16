function Pagination({ total, perPage, page, setPage }) {
  const pages = Math.ceil(total / perPage);

  return (
    <div>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>

      {[...Array(pages)].map((_, i) => (
        <button key={i} onClick={() => setPage(i + 1)}>
          {i + 1}
        </button>
      ))}

      <button disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default Pagination;