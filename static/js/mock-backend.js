// Static demo: answers the API calls that the real Python backend would handle.
// Nothing typed into the login form is sent or stored anywhere.
(() => {
    const demoUser = {
        username: "demo_user",
        title: "Lord",
        firstname: "Demo",
        lastname: "Visitor",
        email: "demo@example.com",
        attribs: [],
        authlevel: 5
    }

    const reply = body => new Promise(resolve => setTimeout(() => resolve(
        new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json" } })
    ), 300))

    const realFetch = window.fetch.bind(window)

    window.fetch = (input, options = {}) => {
        if (input === "/auth/api/login") {
            const { username, password } = JSON.parse(options.body)
            // Any non-empty username and password is accepted
            if (!username || !password) {
                return reply({ response: "Invalid Credentials.", token: null, success: false })
            }
            return reply({ response: `Welcome, ${demoUser.firstname}.`, token: "ARTEMIS-DEMO-TOKEN", success: true })
        }
        if (input === "/auth/api/self") return reply(demoUser)
        return realFetch(input, options)
    }
})()
