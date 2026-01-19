const passwordInput = document.getElementById("passwordInput")
const rules = document.querySelectorAll(".rule")
const message = document.getElementById("message")

const validators = {
  length: pw => pw.length >= 8,
  uppercase: pw => /[A-Z]/.test(pw),
  number: pw => /[0-9]/.test(pw),
  special: pw => /[!@#$%^&*(),.?":{}|<>]/.test(pw)
}

passwordInput.addEventListener("input", () => {
  const pw = passwordInput.value

  let allSatisfied = true

  rules.forEach(ruleEl => {
    const rule = ruleEl.getAttribute("data-rule")
    const valid = validators[rule](pw)
    if (valid) {
      ruleEl.classList.add("satisfied")
    } else {
      ruleEl.classList.remove("satisfied")
      allSatisfied = false
    }
  })

  if (allSatisfied) {
    message.textContent = "Şifreniz başarıyla oluşturuldu!"
  } else {
    message.textContent = "Şifreniz gerekenleri karşılamıyor."
  }
})
