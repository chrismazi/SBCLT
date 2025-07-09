"use client"
import clsx from "clsx"
import type React from "react"

import { useRef, useState, useEffect } from "react"

type InputForm = {
  formAction?: (data: FormData) => Promise<{ success: true } | { success: false; error: string }>
  buttonCopy: {
    success: string
    idle: string
    loading: string
  }
} & React.InputHTMLAttributes<HTMLInputElement>

type State = "idle" | "loading" | "success" | "error"

const STATES: Record<State, State> = {
  idle: "idle",
  loading: "loading",
  success: "success",
  error: "error",
}

export function InputForm({ formAction, buttonCopy, ...props }: InputForm) {
  const [state, setState] = useState<State>(STATES.idle)
  const [error, setError] = useState<string>()
  const [value, setValue] = useState("")
  const errorTimeout = useRef<NodeJS.Timeout | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)

  // Auto-reset success state back to idle after 2 seconds
  useEffect(() => {
    if (state === STATES.success) {
      setShowSuccess(true)
      const resetTimeout = setTimeout(() => {
        setState(STATES.idle)
      }, 2000)

      return () => clearTimeout(resetTimeout)
    }
  }, [state])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formEl = e.currentTarget
    if (state === STATES.success || state === STATES.loading) return
    if (errorTimeout.current) {
      clearTimeout(errorTimeout.current)
      setError(undefined)
      setState(STATES.idle)
    }
    if (formAction && typeof formAction === "function") {
      try {
        setState(STATES.loading)
        const formData = new FormData(formEl)
        const email = formData.get("email")
        // Send to API
        const res = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        })
        const data = await res.json()
        if (!res.ok || !data.success) {
          setState(STATES.error)
          setError(data.error || "Submission failed")
          errorTimeout.current = setTimeout(() => {
            setError(undefined)
            setState(STATES.idle)
          }, 3000)
          return
        }
        setState(STATES.success)
        formEl.reset()
        setValue("")
      } catch (error) {
        setState(STATES.error)
        setError("There was an error while submitting the form")
        console.error(error)
        errorTimeout.current = setTimeout(() => {
          setError(undefined)
          setState(STATES.idle)
        }, 3000)
      }
    }
  }
  const isSubmitted = state === "success"
  const inputDisabled = state === "loading"

  return (
    <form className="flex flex-col gap-2 w-full relative" onSubmit={handleSubmit}>
      <div className="flex items-center justify-between gap-3 relative">
        <input
          {...props}
          value={value}
          className={clsx(
            "flex-1 text-sm pl-4 pr-28 py-2 h-11 bg-white text-gray-900 placeholder-gray-400 cursor-text rounded-full border border-gray-300",
          )}
          disabled={inputDisabled}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          data-1p-ignore
          data-lpignore
          autoFocus
        />
        <button
          type="submit"
          disabled={inputDisabled}
          className={clsx(
            "absolute h-8 px-3.5 bg-gray-900 text-white text-sm top-1/2 transform -translate-y-1/2 right-1.5 rounded-full font-medium flex gap-1 items-center",
            "disabled:cursor-not-allowed",
            {
              "bg-gray-700 text-white": state === "loading",
            },
            inputDisabled && "cursor-not-allowed",
          )}
        >
          {state === "loading" ? (
            <>
              {buttonCopy.loading}
              <Loading />
            </>
          ) : isSubmitted ? (
            buttonCopy.success
          ) : (
            buttonCopy.idle
          )}
        </button>
      </div>
      <div className="w-full h-2" />
      {error && <p className="absolute text-xs text-[#ff0000] top-full -translate-y-1/2 px-2">{error}</p>}
      {showSuccess && (
        <div className="mt-4 p-3 rounded-xl bg-white shadow text-center text-green-700 font-medium border border-green-200 relative flex items-center justify-center">
          <span className="flex-1">Thank you! Your request has been submitted. We’ll notify you via email.</span>
          <button
            type="button"
            aria-label="Close"
            className="absolute right-2 top-1 text-gray-400 hover:text-gray-700 text-lg font-bold"
            onClick={() => { setShowSuccess(false); setState(STATES.idle); }}
          >
            ×
          </button>
        </div>
      )}
    </form>
  )
}

const Loading = () => (
  <div className="flex items-center gap-2">
    <div className="w-4 h-4 rounded-full border border-[currentColor] !border-t-[transparent] animate-spin" />
  </div>
) 