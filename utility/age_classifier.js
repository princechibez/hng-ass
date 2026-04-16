const ageClassifier = (age) => {
  switch (age) {
    case age <= 12:
      return "child";
    case age >= 13 && age <= 19:
      return "child";
    case age >= 20 && age <= 59:
      return "adult";
    case age >= 60:
      return "senior";
    default:
      return "unknown age group";
  }
};
