const $ = (id) => document.getElementById(id);
const api = async (url, options = {}) => {
    const response = await fetch(url, { ...options, headers: { "Content-Type": "application/json", ...(options.headers || {}) } });
    if (response.status === 401 || response.status === 403) throw new Error("Admin authentication failed. Check ADMIN_USERNAME and ADMIN_PASSWORD, then reload this page.");
    if (!response.ok) throw new Error(await response.text() || `Request failed (${response.status})`);
    return response.status === 204 ? null : response.json();
};
async function loadContacts() {
    try { const rows = await api("/api/admin/contacts"); $("contacts").innerHTML = rows.map(x => `<tr><td>${esc(x.name)}<br>${esc(x.email)}</td><td>${esc(x.company || "")}</td><td>${esc(x.interest || "")}</td><td>${esc(x.message)}</td><td>${esc(x.createdAt || "")}</td><td><button class="small-btn danger" data-delete-contact="${x.id}">Delete</button></td></tr>`).join("") || '<tr><td colspan="6">No enquiries yet.</td></tr>'; $("contactStatus").textContent = `${rows.length} enquiry record(s).`; }
    catch (e) { $("contactStatus").textContent = e.message; }
}
function esc(v) { return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
async function loadContent() { const kind = $("kind").value; try { const rows = await api(`/api/${kind}`); $("contentRows").innerHTML = rows.map(x => `<tr><td>${x.id}</td><td>${esc(x.title)}</td><td>${esc(x.slug)}</td><td>${esc(x.summary || "")}</td><td><button class="small-btn" data-edit="${x.id}" data-title="${esc(x.title)}" data-slug="${esc(x.slug)}" data-summary="${esc(x.summary || "")}" data-content="${esc(x.content || "")}">Edit</button> <button class="small-btn danger" data-delete="${x.id}">Delete</button></td></tr>`).join("") || '<tr><td colspan="5">No records yet. Add the first record above.</td></tr>'; $("contentStatus").textContent = `${rows.length} ${kind} record(s).`; } catch (e) { $("contentStatus").textContent = e.message; } }
$("loadContacts").addEventListener("click", loadContacts); $("loadContent").addEventListener("click", loadContent); $("kind").addEventListener("change", loadContent);
$("clearContent").addEventListener("click", () => ["recordId", "title", "slug", "summary", "content"].forEach(id => $(id).value = ""));
$("saveContent").addEventListener("click", async () => { const kind = $("kind").value, id = $("recordId").value; const payload = { title: $("title").value.trim(), slug: $("slug").value.trim(), summary: $("summary").value, content: $("content").value }; if (!payload.title || !payload.slug) { $("contentStatus").textContent = "Title and slug are required."; return; } try { await api(id ? `/api/admin/${kind}/${id}` : `/api/admin/${kind}`, { method: id ? "PUT" : "POST", body: JSON.stringify(payload) }); $("contentStatus").textContent = "Record saved."; $("clearContent").click(); loadContent(); } catch (e) { $("contentStatus").textContent = e.message; } });
document.addEventListener("click", async e => {
    const c = e.target.closest("[data-delete-contact]"); if (c && confirm("Delete this enquiry?")) { try { await api(`/api/admin/contacts/${c.dataset.deleteContact}`, { method: "DELETE" }); loadContacts(); } catch (err) { $("contactStatus").textContent = err.message; } }
    const d = e.target.closest("[data-delete]"); if (d && confirm("Delete this content record?")) { try { await api(`/api/admin/${$("kind").value}/${d.dataset.delete}`, { method: "DELETE" }); loadContent(); } catch (err) { $("contentStatus").textContent = err.message; } }
    const edit = e.target.closest("[data-edit]"); if (edit) { $("recordId").value = edit.dataset.edit; $("title").value = edit.dataset.title; $("slug").value = edit.dataset.slug; $("summary").value = edit.dataset.summary; $("content").value = edit.dataset.content; window.scrollTo({ top: 0, behavior: "smooth" }); }
});
loadContacts(); loadContent();
