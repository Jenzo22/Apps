'use client'

import { Trophy, Medal, Award, Flame, TrendingUp } from 'lucide-react'

interface LeaderboardEntry {
  rank: number
  name: string
  xp: number
  level: number
  streak: number
  avatar: string
}

const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, name: 'Alex Chen', xp: 12500, level: 12, streak: 45, avatar: '👑' },
  { rank: 2, name: 'Sarah Johnson', xp: 11800, level: 11, streak: 52, avatar: '⭐' },
  { rank: 3, name: 'Mike Rodriguez', xp: 11200, level: 11, streak: 38, avatar: '🏆' },
  { rank: 4, name: 'Emma Williams', xp: 9800, level: 10, streak: 29, avatar: '🌟' },
  { rank: 5, name: 'David Lee', xp: 9200, level: 9, streak: 41, avatar: '💎' },
  { rank: 6, name: 'Lisa Anderson', xp: 8700, level: 9, streak: 33, avatar: '✨' },
  { rank: 7, name: 'John Smith', xp: 8100, level: 8, streak: 27, avatar: '🎯' },
  { rank: 8, name: 'Maria Garcia', xp: 7800, level: 8, streak: 35, avatar: '🔥' },
  { rank: 9, name: 'James Brown', xp: 7200, level: 7, streak: 22, avatar: '⚡' },
  { rank: 10, name: 'Emily Davis', xp: 6900, level: 7, streak: 31, avatar: '💫' },
]

export default function LeaderboardPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Leaderboard</h1>
        <p className="text-gray-600">See how you rank against other learners</p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[leaderboardData[1], leaderboardData[0], leaderboardData[2]].map((user, index) => {
          const heights = ['h-32', 'h-40', 'h-28']
          const colors = [
            'from-gray-400 to-gray-500',
            'from-yellow-400 to-yellow-500',
            'from-orange-400 to-orange-500',
          ]
          const medals = [Medal, Trophy, Medal]
          const MedalIcon = medals[index]

          return (
            <div key={user.rank} className="text-center">
              <div className={`bg-gradient-to-b ${colors[index]} ${heights[index]} rounded-t-xl flex flex-col items-center justify-end p-4 mb-2`}>
                <div className="text-4xl mb-2">{user.avatar}</div>
                <MedalIcon className={`w-8 h-8 ${index === 1 ? 'text-yellow-600' : 'text-white'}`} />
              </div>
              <div className="bg-white rounded-b-xl p-4 border border-gray-200">
                <p className="font-bold text-lg">{user.name}</p>
                <p className="text-sm text-gray-600">{user.xp.toLocaleString()} XP</p>
                <p className="text-xs text-gray-500">Level {user.level}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Full Leaderboard */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-700">
            <div className="col-span-1">Rank</div>
            <div className="col-span-4">User</div>
            <div className="col-span-2">XP</div>
            <div className="col-span-2">Level</div>
            <div className="col-span-3">Streak</div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {leaderboardData.map((user) => (
            <div
              key={user.rank}
              className="p-4 hover:bg-gray-50 transition-colors grid grid-cols-12 gap-4 items-center"
            >
              <div className="col-span-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  user.rank <= 3
                    ? 'bg-primary-100 text-primary-700'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {user.rank}
                </div>
              </div>
              <div className="col-span-4 flex items-center gap-3">
                <div className="text-2xl">{user.avatar}</div>
                <div>
                  <p className="font-medium">{user.name}</p>
                </div>
              </div>
              <div className="col-span-2">
                <p className="font-medium">{user.xp.toLocaleString()}</p>
              </div>
              <div className="col-span-2">
                <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-sm font-medium">
                  Level {user.level}
                </span>
              </div>
              <div className="col-span-3 flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="font-medium">{user.streak} days</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-6 h-6 text-primary-600" />
            <h3 className="font-bold">Total Participants</h3>
          </div>
          <p className="text-3xl font-bold">10,234</p>
          <p className="text-sm text-gray-600 mt-1">Active learners</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <h3 className="font-bold">Average XP</h3>
          </div>
          <p className="text-3xl font-bold">3,456</p>
          <p className="text-sm text-gray-600 mt-1">Per user</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Flame className="w-6 h-6 text-orange-600" />
            <h3 className="font-bold">Longest Streak</h3>
          </div>
          <p className="text-3xl font-bold">127</p>
          <p className="text-sm text-gray-600 mt-1">Days</p>
        </div>
      </div>
    </div>
  )
}


