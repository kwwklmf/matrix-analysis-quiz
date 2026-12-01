-- Preserve explicit equation numbers in the native MathML version.
function Math(formula)
  if formula.mathtype == "DisplayMath" then
    formula.text = formula.text:gsub("\\tag{([%d%.]+)}", "\\qquad\\text{(%1)}")
    return formula
  end
end
