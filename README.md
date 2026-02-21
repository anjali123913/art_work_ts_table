# Art Institute of Chicago – Artwork Table

This project is a React application built as part of a frontend internship assignment.  
It displays artwork data from the Art Institute of Chicago API using a server-side paginated data table with persistent row selection.

---

## 🚀 Tech Stack

- React (Vite)
- TypeScript
- PrimeReact
- PrimeIcons

---

## 📊 Features

- Fetches artwork data from the Art Institute of Chicago API
- Displays data in a PrimeReact DataTable
- Server-side pagination (data is fetched per page)
- Row selection using checkboxes
- Select / deselect all rows on the current page
- Custom selection overlay to select N rows from the current page
- Persistent row selection across page navigation
- Clean and minimal UI

---

## 🧠 Key Implementation Details

- **Server-side pagination**  
  Data is fetched from the API whenever the page changes. No bulk or prefetched data is stored.

- **Persistent selection**  
  Selected rows are tracked using a `Set` of artwork IDs.  
  Only IDs are stored — row objects from other pages are never cached.

- **Custom row selection overlay**  
  Allows selecting a specific number of rows from the current page without triggering additional API calls.

- **No prefetching**  
  The application strictly avoids fetching data from non-active pages.