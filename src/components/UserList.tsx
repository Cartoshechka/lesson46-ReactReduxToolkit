import React, { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../redux/store'
import { fetchUsers } from '../redux/asyncActions/userActions'
import '../styles/UserList.css'

const UserList: React.FC = () => {
  const dispatch = useAppDispatch()
  const { items, loading, error } = useAppSelector((state) => state.users)

  //Определение сколько скелетов отобразить
  //Если данные есть то берем их количество
  //Если данных нет то отображаем 6 скелетов
  const skeletonCount = items.length > 0 ? items.length : 6

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  if (error && items.length === 0) {
    return (
      <div className="error-container">
        <span>Error: {error}</span>
        <button
          onClick={() => dispatch(fetchUsers())}
          className="refresh-button"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="user-section">
      <div className="user-header">
        <h1>Our Team</h1>
        <button
          className="refresh-button"
          onClick={() => dispatch(fetchUsers())}
          disabled={loading}
        >
          {loading ? 'Updating...' : 'Refresh'}
        </button>
      </div>

      <ul className="user-grid">
        {loading
          ? /* Показываем скелетоны во время загрузки */
            [...Array(skeletonCount)].map((_, index) => (
              <li key={index} className="skeleton-card"></li>
            ))
          : /* Показываем реальные данные */
            items.map((user) => (
              <li key={user.id} className="user-card">
                <h3 className="user-name">{user.name}</h3>
                <span className="user-email">{user.email}</span>
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="user-website"
                >
                  {user.website}
                </a>
              </li>
            ))}
      </ul>
    </div>
  )
}

export default UserList
