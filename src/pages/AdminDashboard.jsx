
import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  // Check admin login
  const isAdmin = localStorage.getItem("adminLoggedIn") === "true";

  // Load artworks from Local Storage
  const [artworks, setArtworks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("artworks") || "[]");
    } catch {
      return [];
    }
  });

  // Form states
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  // Save artworks
  const saveArtworks = (updatedArtworks) => {
    setArtworks(updatedArtworks);

    localStorage.setItem(
      "artworks",
      JSON.stringify(updatedArtworks)
    );
  };

  // Add or update artwork
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !artist.trim() || !price || Number(price) <= 0) {
      alert("Please enter valid artwork details.");
      return;
    }

    if (editId !== null) {
      const updatedArtworks = artworks.map((art) =>
        art.id === editId
          ? {
              ...art,
              title: title.trim(),
              artist: artist.trim(),
              price: Number(price),
            }
          : art
      );

      saveArtworks(updatedArtworks);
      alert("Artwork updated successfully!");
    } else {
      const newArtwork = {
        id: Date.now(),
        title: title.trim(),
        artist: artist.trim(),
        price: Number(price),
      };

      saveArtworks([...artworks, newArtwork]);
      alert("Artwork added successfully!");
    }

    clearForm();
  };

  // Clear form
  const clearForm = () => {
    setTitle("");
    setArtist("");
    setPrice("");
    setEditId(null);
  };

  // Edit artwork
  const editArtwork = (art) => {
    setTitle(art.title);
    setArtist(art.artist);
    setPrice(art.price);
    setEditId(art.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete artwork
  const deleteArtwork = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this artwork?"
    );

    if (!confirmDelete) return;

    const updatedArtworks = artworks.filter(
      (art) => art.id !== id
    );

    saveArtworks(updatedArtworks);
    alert("Artwork deleted successfully!");
  };

  // Admin logout
  const logout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/admin-login");
  };

  // Protect admin page
  if (!isAdmin) {
    return <Navigate to="/admin-login" replace />;
  }

  return (
    <div className="gallery-page">
      <h1>Admin Dashboard</h1>

      <p>Manage artworks from the Admin Module.</p>

      <button onClick={logout}>
        Admin Logout
      </button>

      <hr />

      <h2>
        {editId !== null ? "Edit Artwork" : "Add New Artwork"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Artwork Title</label>

          <input
            type="text"
            placeholder="Enter artwork title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Artist Name</label>

          <input
            type="text"
            placeholder="Enter artist name"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Price</label>

          <input
            type="number"
            placeholder="Enter price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="1"
            required
          />
        </div>

        <button className="btn" type="submit">
          {editId !== null ? "Update Artwork" : "Add Artwork"}
        </button>

        {editId !== null && (
          <button
            type="button"
            onClick={clearForm}
            style={{ marginTop: "10px" }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      <hr />

      <h2>Artwork Management</h2>

      <div className="artwork-grid">
        {artworks.length === 0 ? (
          <p>No artworks added yet.</p>
        ) : (
          artworks.map((art) => (
            <div className="artwork-card" key={art.id}>
              <div className="artwork-image">
                🎨
              </div>

              <h2>{art.title}</h2>

              <p>Artist: {art.artist}</p>

              <h3>₹{art.price}</h3>

              <button
                onClick={() => editArtwork(art)}
              >
                Edit Artwork
              </button>

              <button
                onClick={() => deleteArtwork(art.id)}
                style={{ marginTop: "10px" }}
              >
                Delete Artwork
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
