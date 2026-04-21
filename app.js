<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Admin — Bella Casa</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="site-header">
    <div class="logo">Bella Casa S&H</div>
    <nav class="nav">
      <a href="index.html">Home</a>
      <a href="books.html">Books</a>
      <a href="cart.html">Cart</a>
      <a href="admin.html">Admin</a>
      <a href="login.html" id="login-link">Login</a>
      <button id="logout-btn" class="btn hidden">Logout</button>
    </nav>
  </header>

  <main class="container page">
    <h2>Admin Panel</h2>

    <div id="admin-notice" class="card muted small" style="display:none">
      You must be an <strong>Admin</strong> to manage books.
    </div>

    <div id="admin-area" style="display:none">
      <div class="grid">

        <div class="card">
          <h3>Add / Edit Book</h3>
          <form id="book-form">
            <label>Title <input id="book-title" required /></label>
            <label>Author <input id="book-author" required /></label>
            <label>Price (USD) <input id="book-price" type="number" min="0" step="0.01" required /></label>
            <label>Copies <input id="book-copies" type="number" min="0" required /></label>
            <label>PDF Link (Optional) <input id="book-pdf-link" /></label>
            <input type="hidden" id="book-id" />
            <div style="display:flex; gap:10px; margin-top:10px">
              <button class="btn" type="submit">Save Book</button>
              <button id="clear-book" class="btn ghost" type="button" onclick="document.getElementById('book-form').reset(); document.getElementById('book-id').value = '';">Clear</button>
            </div>
          </form>
        </div>

        <div class="card">
          <h3>All Books</h3>
          <div id="admin-books" class="card-list"></div>
        </div>

        <div class="card">
          <h3>Borrow Records</h3>
          <div id="borrow-records" class="card-list"></div>
        </div>

        <div class="card">
          <h3>Users</h3>
          <div id="users-list" class="card-list"></div>
        </div>

      </div>
    </div>

  </main>

  <script src="app.js"></script>
</body>
</html>