export default {
  name: 'Pumpswap',
  commands: [
    {
      name: 'Lệnh đọc và lọc pool theo cấu hình',
      instance: 'PoolCheckerCommand'
    },
    {
      name: 'Lệnh mua',
      instance: 'Buy'
    }
  ]
} as const
