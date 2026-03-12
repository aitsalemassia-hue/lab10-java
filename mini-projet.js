function effectuerCalcul(a, b, operation) {
  const num1 = Number(a);
  const num2 = Number(b);

  if (isNaN(num1) || isNaN(num2)) {
    throw new Error("Veuillez entrer des nombres valides");
  }

  if (operation === "/" && num2 === 0) {
    throw new Error("Division par 0 impossible");
  }

  switch (operation) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      return num1 / num2;
    default:
      throw new Error("Opération invalide");
  }
}

function calculer(a, b, op) {
  try {
    const resultat = effectuerCalcul(a, b, op);
    console.log("Résultat :", resultat);
  } catch (erreur) {
    console.log("Erreur :", erreur.message);
  }
}
calculer(10, 5, "+")
calculer(10, 0, "/")
calculer("a", 5, "*");