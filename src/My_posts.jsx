function My_posts({ title, date, status }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{date}</p>
      <p>Status: {status}</p>
    </article>
  );
}

export default My_posts;

