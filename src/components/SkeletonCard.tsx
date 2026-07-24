import { motion } from 'framer-motion'

interface SkeletonCardProps {
  index: number
}

export function SkeletonCard({ index }: SkeletonCardProps) {
  return (
    <motion.div
      className="glass rounded-2xl p-4 flex flex-col items-center gap-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02, duration: 0.4 }}
    >
      <div className="w-20 h-20 rounded-xl bg-white/[0.04] animate-pulse" />
      <div className="w-16 h-3 rounded-full bg-white/[0.04] animate-pulse" />
      <div className="flex gap-1.5">
        <div className="w-12 h-4 rounded-full bg-white/[0.04] animate-pulse" />
        <div className="w-12 h-4 rounded-full bg-white/[0.04] animate-pulse" />
      </div>
    </motion.div>
  )
}
