interface Props {
  total: number
  todo: number
  doing: number
  done: number
}

export default function StatsBar({ total, todo, doing, done }: Props) {
  const items = [
    { label: '全件数', value: total, color: 'text-gray-800' },
    { label: '未着手', value: todo, color: 'text-gray-600' },
    { label: '実行中', value: doing, color: 'text-orange-600' },
    { label: '完了', value: done, color: 'text-green-700' },
  ]

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-2 bg-white border border-gray-200 rounded-md px-3 py-1.5 shadow-sm"
        >
          <span className="text-xs text-gray-500">{item.label}</span>
          <span className={`text-sm font-semibold ${item.color}`}>{item.value}</span>
        </div>
      ))}
    </div>
  )
}
