import { useCallback, useState } from 'react'

function useForm({ initialValues, validate }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isValidating, setIsValidating] = useState(false)

  const runValidate = useCallback(
    async (nextValues) => {
      if (!validate) return {}
      const result = validate(nextValues)
      if (result && typeof result.then === 'function') {
        setIsValidating(true)
        try {
          const asyncErrors = (await result) || {}
          setErrors(asyncErrors)
          return asyncErrors
        } finally {
          setIsValidating(false)
        }
      }
      const syncErrors = result || {}
      setErrors(syncErrors)
      return syncErrors
    },
    [validate]
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  const handleSubmit = async (event, onSubmit) => {
    event.preventDefault()
    const validation = await runValidate(values)
    if (Object.keys(validation).length === 0 && onSubmit) {
      onSubmit(values)
    }
  }

  const reset = () => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }

  return {
    values,
    errors,
    touched,
    isValidating,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  }
}

function Challenge03_AdvancedFormHook() {
  const [submitted, setSubmitted] = useState(null)

  const validate = async (values) => {
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Name is required'
    if (!values.email.trim()) nextErrors.email = 'Email is required'
    if (values.email && !values.email.includes('@')) {
      nextErrors.email = 'Email looks invalid'
    }
    await new Promise((resolve) => setTimeout(resolve, 300))
    if (values.email.endsWith('@spam.com')) {
      nextErrors.email = 'Please use a real email'
    }
    return nextErrors
  }

  const form = useForm({
    initialValues: { name: '', email: '' },
    validate,
  })

  return (
    <div style={{ maxWidth: 360 }}>
      <form
        onSubmit={(event) =>
          form.handleSubmit(event, (values) => setSubmitted(values))
        }
      >
        <label style={{ display: 'block', marginBottom: 8 }}>
          Name
          <input
            name="name"
            value={form.values.name}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            style={{ width: '100%', marginTop: 4 }}
          />
        </label>
        {form.touched.name && form.errors.name && (
          <div style={{ color: '#b00020', marginBottom: 8 }}>
            {form.errors.name}
          </div>
        )}
        <label style={{ display: 'block', marginBottom: 8 }}>
          Email
          <input
            name="email"
            value={form.values.email}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            style={{ width: '100%', marginTop: 4 }}
          />
        </label>
        {form.touched.email && form.errors.email && (
          <div style={{ color: '#b00020', marginBottom: 8 }}>
            {form.errors.email}
          </div>
        )}
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit">Submit</button>
          <button type="button" onClick={form.reset}>
            Reset
          </button>
        </div>
        {form.isValidating && (
          <div style={{ marginTop: 8, fontSize: 12 }}>Validating...</div>
        )}
      </form>
      {submitted && (
        <pre style={{ marginTop: 12, fontSize: 12 }}>
          {JSON.stringify(submitted, null, 2)}
        </pre>
      )}
    </div>
  )
}

export default Challenge03_AdvancedFormHook
