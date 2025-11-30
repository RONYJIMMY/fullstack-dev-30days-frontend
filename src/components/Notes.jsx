import React, { useEffect, useState } from 'react'

function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);


  //Load all notes
  // const fetchNotes= () => {
  //     fetch("http://localhost:8080/api/notes")
  //    .then(res => res.json())
  //    .then((data) => setNotes(data));
  //    };

  const loadNotes = () => {
    fetch(
      `http://localhost:8080/api/notes/search?page=${page}&size=5&keyword=${keyword}`
    )
      .then((res) => res.json())
      .then((data) => {
        // console.log(data)
        setNotes(data?.content || []);
        setTotalPages(data?.totalPages || 0);
      });
  };

  // console.log(notes, "notes");
  //Load notes on page load
  useEffect(() => {
    loadNotes();
  }, [page]);


  
  // CREATE or UPDATE note

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = { title, content };

    setErrors({});// clear previous errors

    //Update mode

    if(editingId !== null){
      fetch(`http://localhost:8080/api/notes/${editingId}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload),
      })
      .then((res)=> res.json())
      .then((data) => {
        if (!data.id) {
            setErrors(data);
          return; // STOP chain
        }
        // Update note in UI
          setNotes(notes.map((n) => (n.id === editingId ? data : n)));
          resetForm();
          loadNotes();
      });
    return;
    }

    // ============================
    // CREATE MODE
    // ============================
    fetch("http://localhost:8080/api/notes", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(payload),
    })
    .then(res => res.json())
    .then((data) => {
      if(!data.id) {
           setErrors(data);
          // } 
          return;
      }
      resetForm();
        loadNotes();
    });
  };

   // ============================
  // EDIT
  // ============================
  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);
  };

  const resetForm = () => {
    setTitle("");
    setContent("");
    setEditingId(null);
    setErrors({});
  };

  // ============================
  // DELETE
  // ============================
  const handleDelete = async (id) => {
    await fetch(`http://localhost:8080/api/notes/${id}`, {
        method: "DELETE"
    });
    loadNotes();
  };



  return (
    <div style={{padding: "20px", maxWidth: "500px", margin: "auto"}}>
       <h2>{editingId ? "Edit Note" : "Add Note"}</h2>
       <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder='Title'
          style={{width: "100%", marginBottom: "10px", padding: "8px"}}/>
           {errors.title && (
      <p className="text-red-500 text-sm mt-1">{errors.title}</p>
    )}
        <input
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder='Content'
          style={{width: "100%", marginBottom: "10px", padding: "8px"}}
          />
          {errors.content && (
      <p className="text-red-500 text-sm mt-1">{errors.content}</p>
    )}
        <button type="submit" className='px-4 py-2 m-2 bg-blue-600 text-white rounded'>
          {editingId ? "Update Note" : "Add Note"}
        </button>
        </form>

       <hr />


       <h2>All Notes</h2>
       
        {/* SEARCH */}
       <div style={{marginBottom: "20px"}}>
          <input
          type="text"
          placeholder='Search Notes...'
          value={keyword}
          onChange={(e) => 
            {
              setKeyword(e.target.value);
              setPage(0);
            }}
          style={{ padding: "10px", width: "80%"}}
          />

          <button
           onClick={()=> loadNotes()}
          style={{
            padding: "10px",
            background: "#14b8a6",
            color: "white",
            marginLeft: "10px"
          }}>
            Search
            </button>
       </div>

      {/* NOTES LIST */}

        {notes.map((note) => (
        <div key={note.id}
        style={{
          border: "1px solid #ddd",
          padding: "10px",
          marginBottom:"10x"
        }}> 
          <h3>{note.title}</h3>
          <p>{note.content} </p>
          <button onClick={() => handleEdit(note)} className="px-4 py-2 mr-2 bg-green-600 text-white rounded"> Edit</button>
          <button onClick={() => handleDelete(note.id)} className="px-4 py-2 bg-red-600 text-white rounded">Delete</button>
          </div>
      ))}

{/* PAGINATION ALWAYS VISIBLE */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 0}
          style={{ padding: "10px" }}
        >
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page + 1} of {totalPages}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page + 1 === totalPages}
          style={{ padding: "10px" }}
        >
          Next
        </button>
      </div>

    </div>
    
  );
}

export default Notes
