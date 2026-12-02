-- Preserve explicit equation numbers in the native MathML version.
function Math(formula)
  if formula.mathtype == "DisplayMath" then
    formula.text = formula.text:gsub("\\tag{([%d%.]+)}", "\\qquad\\text{(%1)}")
    return formula
  end
end

-- Use a breakable space between the bilingual label and its definition.
function Str(word)
  local rest = word.text:match("^　(.+)$")
  if rest then
    return {pandoc.Space(), pandoc.Str(rest)}
  elseif word.text == "　" then
    return pandoc.Space()
  end
end
