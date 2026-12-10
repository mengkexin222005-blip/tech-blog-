// Blog posts shared by index.html and post.html
window.POSTS = [
  { slug: "docker-in-10-minutes", category: "DevOps", date: "Dec 8, 2026", minutes: 6,
    title: "Docker in 10 minutes: containers explained for students",
    excerpt: "Images, containers, volumes and networks, explained with one analogy you won't forget.",
    body: [
      ["p", "If you've ever heard \"it works on my machine\", Docker is the fix. A container packs an app together with everything it needs to run, so it behaves the same on every computer."],
      ["h2", "Images vs containers"],
      ["p", "Think of an image as a recipe and a container as the dish cooked from it. You can cook many dishes from one recipe, and throwing a dish away doesn't change the recipe."],
      ["h2", "Volumes keep your data"],
      ["p", "Containers are disposable. Anything you want to keep, such as a database's files, goes in a volume, which lives outside the container and survives restarts."],
      ["h2", "Networks let containers talk"],
      ["p", "Containers on the same Docker network can reach each other by service name. Your app connects to the host \"db\" and Docker's built-in DNS finds the right container."],
      ["p", "With these four ideas you can read almost any docker-compose.yml file."]
    ] },
  { slug: "self-host-analytics", category: "Self-hosting", date: "Dec 5, 2026", minutes: 5,
    title: "Why we self-host our website analytics",
    excerpt: "Owning your data, skipping cookie banners and learning a lot about servers along the way.",
    body: [
      ["p", "Most websites send every visit to a big analytics company. Self-hosted tools like Umami keep that data on a server you control."],
      ["h2", "No cookies needed"],
      ["p", "Umami counts visitors without storing cookies in their browsers, so the numbers stay useful while visitors stay anonymous."],
      ["h2", "What you learn"],
      ["p", "Running it yourself teaches containers, databases, reverse proxies and HTTPS, which are the same skills used to run production systems."]
    ] },
  { slug: "esp32-first-project", category: "IoT", date: "Nov 29, 2026", minutes: 7,
    title: "Your first ESP32 project: a Wi-Fi temperature logger",
    excerpt: "A ₱300 board, one sensor and 40 lines of code to log temperatures to the cloud.",
    body: [
      ["p", "The ESP32 is a tiny microcontroller with built-in Wi-Fi. It's perfect for small sensor projects."],
      ["h2", "What you need"],
      ["p", "An ESP32 dev board, a DHT22 temperature sensor, three jumper wires and a USB cable."],
      ["h2", "How it works"],
      ["p", "Every minute the board reads the sensor, connects to Wi-Fi and sends the reading to a small web API, which stores it in a database for charting."]
    ] },
  { slug: "git-commands-cheatsheet", category: "Tools", date: "Nov 20, 2026", minutes: 4,
    title: "The 12 Git commands you'll actually use",
    excerpt: "Forget the hundred-page manual. These are the commands that cover 95% of group projects.",
    body: [
      ["p", "Git can do a lot, but day to day you need only a handful of commands."],
      ["h2", "The daily loop"],
      ["p", "git pull to get your groupmates' changes, git add and git commit to save your work, and git push to share it."],
      ["h2", "When things go wrong"],
      ["p", "git status tells you where you are, git log shows history and git restore undoes changes to a file you haven't committed yet."]
    ] }
];
