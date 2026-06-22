import { useState } from 'react'

interface Props {
  onAdd: (text: string) => void
}

export default function TaskInput({ onAdd }: Props) {
  const [text, setText] = useState('')

  const handleAdd = () => {
    if (text.trim().length === 0) return
    onAdd(text)
    setText('')
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <label htmlFor="bulk-input" className="block text-sm font-medium text-gray-700 mb-2">
        タスクを一括登録（1行＝1タスク。空行は無視されます）
      </label>
      <textarea
        id="bulk-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={'見積書作成\nA社へ返信\nホームページ修正\n請求書確認'}
        className="w-full h-28 resize-y border border-gray-300 rounded-md p-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
      />
      <div className="flex justify-end mt-3">
        <button
          onClick={handleAdd}
          className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 active:bg-blue-800 transition-colors"
        >
          追加
        </button>
      </div>
    </div>
  )
}
