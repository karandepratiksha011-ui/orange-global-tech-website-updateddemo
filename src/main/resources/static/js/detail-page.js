(() => {
    const params = new URLSearchParams(window.location.search);
    const section = params.get('section') || 'Explore';
    const title = params.get('title') || 'Explore our capabilities';
    const description = params.get('description') || 'Discover how thoughtful technology can support your goals.';
    document.title = `${title} | Orange Global Tech`;
    document.getElementById('detail-section').textContent = section.toUpperCase();
    document.getElementById('detail-title').textContent = title;
    document.getElementById('detail-description').textContent = description;
    const contact = `contact.html?interest=${encodeURIComponent(title)}`;
    document.getElementById('detail-contact').href = contact;
    document.getElementById('detail-contact-bottom').href = contact;
    const back = section.toLowerCase().includes('industry') || section.toLowerCase().includes('healthcare') || section.toLowerCase().includes('finance') || section.toLowerCase().includes('education') || section.toLowerCase().includes('manufacturing') || section.toLowerCase().includes('retail') ? 'industries.html' : section.toLowerCase().includes('insight') ? 'about.html#insights' : 'services.html';
    document.getElementById('detail-back').href = back;
})();
