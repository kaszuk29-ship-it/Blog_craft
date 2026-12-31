function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <p>&copy; {year} Blog craft. All rights reserved.</p>
    </footer>
  );
}

export default Footer;