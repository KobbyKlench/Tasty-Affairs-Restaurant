function orderFood(itemName) {
  const now = new Date()
  const hours = now.getHours()

  if (hours >= 12) {
    alert(`Sorry! Pre-orders for today ended at 12:00 PM. Please order ${itemName} tomorrow morning.`)
  } else {
    alert(`Success! Your pre-order for "${itemName}" has been received. We'll start preparing it fresh.`)
  }
}

const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()
    alert("Thank you for your message! Our team will get back to you shortly.")
    contactForm.reset()
  })
}

document.querySelectorAll(".dropdown-content a").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href.includes("#")) {

      if (window.location.pathname.includes("menu.html")) {
        e.preventDefault()
        const targetId = href.split("#")[1]
        const element = document.getElementById(targetId)
        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
        }
      }
    }
  })
})
