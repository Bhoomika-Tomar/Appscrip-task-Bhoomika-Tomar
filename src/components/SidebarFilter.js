import React from 'react'
import styles from '../../styles/SidebarFilter.module.css'

const SidebarFilter = () => {
  const filters = [
    'CUSTOMIZABLE',
    'IDEAL FOR',
    'OCCASION',
    'WORK',
    'FABRIC',
    'SEGMENT',
    'SUITABLE FOR',
    'RAW MATERIALS',
    'PATTERN',
  ]

  return (
    <div className={styles.sidebar}>
      {filters.map((filter, index) => (
        <div key={index} className={styles.filterGroup}>
          <label className={styles.label}>{filter}</label>
          <select className={styles.select}>
            <option>All</option>
            <option>Option 1</option>
            <option>Option 2</option>
          </select>
        </div>
      ))}
    </div>
  )
}

export default SidebarFilter
