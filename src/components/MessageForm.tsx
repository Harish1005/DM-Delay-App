import { Textarea } from "./ui/textarea"
import { Button } from "./ui/button"
import { useState } from "react"
import { toast } from "sonner"

const MessageForm = () => {
  const [message, setMessage] = useState<string>("")
  const [delay, setDelay] = useState<number>(0)
  const [isSending, setIsSending] = useState<boolean>(false)
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null)

  const handleSend = () => {
    setIsSending(true)
    const id = setTimeout(() => {
      toast.success("Message sent", {
        className: "bg-green-700 text-white font-semibold shadow-lgh",
        position: "top-center"
      })
      setMessage("")
      setIsSending(false)
    }, delay * 1000)
    setTimerId(id)
  }

  const handle10Sec = () => {
    setIsSending(true)
    const id = setTimeout(() => {
      toast.success("Message sent", {
        className: "bg-green-700 text-white font-semibold shadow-lgh",
        position: "top-center"
      })
      setMessage("")
      setIsSending(false)
    }, 10000)
    setTimerId(id)
  }

  const handle20Sec = () => {
    setIsSending(true)
    const id = setTimeout(() => {
      toast.success("Message sent", {
        className: "bg-green-700 text-white font-semibold shadow-lgh",
        position: "top-center"
      })
      setMessage("")
      setIsSending(false)
    }, 10000)
    setTimerId(id)
  }

  const handle30Sec = () => {
    setIsSending(true)
    const id = setTimeout(() => {
      toast.success("Message sent", {
        className: "bg-green-700 text-white font-semibold shadow-lgh",
        position: "top-center"
      })
      setMessage("")
      setIsSending(false)
    }, 10000)
    setTimerId(id)
  }

  const handleCancel = () => {
    if (timerId) {
      clearTimeout(timerId)
      toast.error("Message cancelled", {
        className: "bg-green-700 text-white font-semibold shadow-lgh",
        position: "top-center"
      })
      setIsSending(false)
    }
  }

  return (
    <div className="max-w-md mx-auto p-4 bg-white border-2 shadow-md rounded-lg">
      <h2 className="text-2xl text-center p-4 font-bold">DM Delay Button</h2>
      <Textarea
        placeholder="Type your message here..."
        className="w-full h-32 mb-4"
        onChange={(e) => setMessage(e.target.value)}
        value={message}
      />
      <input
        type="number"
        className="w-full mb-4 border border-gray-300 rounded px-3 py-2"
        value={delay}
        onChange={(e) => setDelay(Number(e.target.value))}
        disabled={isSending}
      />

      <div className="flex justify-between gap-5 mb-4 items-center w-full">
        <button className="w-20 bg-white text-black font-bold border-2 rounded-sm hover:bg-green-700 hover:text-white p-2 hover:cursor-pointer hover:shadow-md transition-all duration-400 ease-in-out" onClick={handle10Sec}>10s</button>
        <button className="w-20 bg-white text-black font-bold border-2 rounded-sm hover:bg-green-700 hover:text-white p-2 hover:cursor-pointer hover:shadow-md transition-all duration-400 ease-in-out" onClick={handle20Sec}>20s</button>
        <button className="w-20 bg-white text-black font-bold border-2 rounded-sm hover:bg-green-700 hover:text-white p-2 hover:cursor-pointer hover:shadow-md transition-all duration-400 ease-in-out" onClick={handle30Sec}>30s</button>
      </div>
      
      {!isSending ? (
        <Button className="w-full bg-green-700 hover:bg-green-700, cursor-pointer" onClick={handleSend}>
          Send
        </Button>
      ) : (
        <Button
          className="w-full"
          variant="destructive"
          onClick={handleCancel}
        >
          Cancel
        </Button>
      )}
    </div>
  )
}

export default MessageForm
