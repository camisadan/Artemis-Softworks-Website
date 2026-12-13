async function PopulateElements() {
    const elements = document.querySelectorAll('[user-info]')

    const render = data => {
        elements.forEach(el => {
            const key = el.getAttribute('user-info')
            el.textContent = data && data[key] !== undefined ? data[key] : ''
        })
    }
    console.log("[ASW ECMASCRIPT FRONTEND] Loading UserData variables from cache...")

    const cached = localStorage.getItem('userData')
    if (cached) {
        try {
            render(JSON.parse(cached))
        } catch {
            localStorage.removeItem('userData')
        }
    } else {
        elements.forEach(el => el.textContent = '[Requesting data from backend...]')
    }
    console.log("[ASW ECMASCRIPT FRONTEND] Updating local UserData storage from backend...")

    try {
        const resp = await fetch('/auth/api/self')
        if (!resp.ok) throw new Error(`Fetch failed: ${resp.status} ${resp.statusText}`)

        const data = await resp.json()
        render(data)
        localStorage.setItem('userData', JSON.stringify(data))
    } catch (err) {
        console.error('Fetch error', err)
        if (!cached) elements.forEach(el => el.textContent = 'Error loading')
    }
}

PopulateElements()
