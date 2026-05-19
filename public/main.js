// ── Edit (UPDATE) helpers ──────────────────────────────────────────────────

function showEditForm(id) {
  document.querySelector(`#book-${id} .view-mode`).style.display = 'none'
  document.querySelector(`#edit-${id}`).style.display = 'block'
}

function cancelEdit(id) {
  document.querySelector(`#book-${id} .view-mode`).style.display = 'flex'
  document.querySelector(`#edit-${id}`).style.display = 'none'
}

function saveEdit(id) {
  const title  = document.querySelector(`#edit-title-${id}`).value.trim()
  const author = document.querySelector(`#edit-author-${id}`).value.trim()
  const genre  = document.querySelector(`#edit-genre-${id}`).value.trim()

  if (!title || !author || !genre) {
    alert('All fields are required.')
    return
  }

  fetch(`/books/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, author, genre }),
  })
    .then(res => {
      if (res.ok) return res.json()
      throw new Error('Update failed')
    })
    .then(data => {
      if (data.success) {
        window.location.reload()
      } else {
        alert('Could not update the book. Please try again.')
      }
    })
    .catch(err => {
      console.error(err)
      alert('An error occurred while updating.')
    })
}

// ── DELETE helper ──────────────────────────────────────────────────────────

function deleteBook(id) {
  if (!confirm('Are you sure you want to delete this book?')) return

  fetch(`/books/${id}`, {
    method: 'DELETE',
  })
    .then(res => {
      if (res.ok) return res.json()
      throw new Error('Delete failed')
    })
    .then(data => {
      if (data.success) {
        const card = document.querySelector(`#book-${id}`)
        card.style.transition = 'opacity .3s'
        card.style.opacity = '0'
        setTimeout(() => card.remove(), 300)

        // Update count badge
        const countEl = document.querySelector('.count')
        if (countEl) {
          const current = parseInt(countEl.textContent.replace(/\D/g, ''), 10)
          countEl.textContent = `(${Math.max(0, current - 1)} books)`
        }
      } else {
        alert(data.message || 'Could not delete the book.')
      }
    })
    .catch(err => {
      console.error(err)
      alert('An error occurred while deleting.')
    })
}
