const Notification = props => {
  const {name, url, className} = props
  return (
    <div className={`card ${className}`}>
      <img className='image' src={url} />
      <p className='des'>{name}</p>
    </div>
  )
}

const element = (
  <div className='bg-container'>
    <h1 className='heading'>Notifications</h1>
    <Notification
      name='Information Message'
      url='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
      className='info-bg'
    />

    <Notification
      name='Success Message'
      url='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
      className='success-bg'
    />

    <Notification
      name='Warning Message'
      url='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
      className='warning-bg'
    />

    <Notification
      name='Error Message'
      url='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
      className='error-bg'
    />
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
