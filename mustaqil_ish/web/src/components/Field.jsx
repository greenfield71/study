// Figma'dagi "Field" componentining kod ko'rinishi: label + input
function Field({ label, textarea, ...inputProps }) {
   return (
      <label className="field">
         <span>{label}</span>
         {textarea ? <textarea rows={4} {...inputProps} /> : <input {...inputProps} />}
      </label>
   )
}

export default Field
