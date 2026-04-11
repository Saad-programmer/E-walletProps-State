import { useState } from 'react'
import HeaderDash from './HeaderDash'
import Main from './Main'

export default function Dashboard() {
  const [showTransferModal, setShowTransferModal] = useState(false)
  const [userData, setUserData] = useState({
    name: 'Ahmed',
    balance: 12500.50,
    revenue: 3450.00,
    expenses: 2150.00,
    activeCards: 2,
    transactions: [
      { id: 1, type: 'sent', amount: 150.00, recipient: 'Jean Dupont', date: '2026-04-10' },
      { id: 2, type: 'received', amount: 500.00, sender: 'Marie Martin', date: '2026-04-09' },
      { id: 3, type: 'sent', amount: 75.50, recipient: 'Amazon', date: '2026-04-08' }
    ],
    cards: [
      { id: 1, type: 'Visa', number: '**** **** **** 4532', holder: 'Ahmed', expiry: '12/28' },
      { id: 2, type: 'Mastercard', number: '**** **** **** 7890', holder: 'Ahmed', expiry: '09/27' }
    ]
  })

  const [activeSection, setActiveSection] = useState('overview')
  const [transferData, setTransferData] = useState({
    beneficiary: '',
    sourceCard: '',
    amount: '',
    saveBeneficiary: false,
    instantTransfer: false
  })

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(amount)
  }

  const getCurrentDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
    return new Date().toLocaleDateString('fr-FR', options)
  }

  const handleTransferChange = (e) => {
    const { name, value, type, checked } = e.target
    setTransferData({
      ...transferData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleTransfer = (e) => {
    e.preventDefault()
    
    if (!transferData.beneficiary || !transferData.sourceCard || !transferData.amount) {
      alert('Veuillez remplir tous les champs')
      return
    }

    const amount = parseFloat(transferData.amount)
    const fee = transferData.instantTransfer ? 13.4 : 0
    const totalAmount = amount + fee

    if (amount > userData.balance) {
      alert('Solde insuffisant')
      return
    }

    // Update balance and add transaction
    const newTransaction = {
      id: userData.transactions.length + 1,
      type: 'sent',
      amount: amount,
      recipient: transferData.beneficiary,
      date: new Date().toISOString().split('T')[0]
    }

    setUserData({
      ...userData,
      balance: userData.balance - totalAmount,
      expenses: userData.expenses + amount,
      transactions: [newTransaction, ...userData.transactions]
    })

    // Reset form and close modal
    setTransferData({
      beneficiary: '',
      sourceCard: '',
      amount: '',
      saveBeneficiary: false,
      instantTransfer: false
    })
    setShowTransferModal(false)
    
    alert(`Transfert de ${formatCurrency(amount)} effectué avec succès!`)
  }

  const calculateTotal = () => {
    const amount = parseFloat(transferData.amount) || 0
    const fee = transferData.instantTransfer ? 13.4 : 0
    return amount + fee
  }

  return (
    <>
      <header>
        <HeaderDash />
      </header>

      <main className="dashboard-main">
        <div className="dashboard-container">
          {/* Sidebar */}
          <aside className="dashboard-sidebar">
            <nav className="sidebar-nav">
              <ul>
                <li className={activeSection === 'overview' ? 'active' : ''}>
                  <a href="#" onClick={() => setActiveSection('overview')}>
                    <i className="fas fa-home"></i>
                    <span>Vue d'ensemble</span>
                  </a>
                </li>
                <li className={activeSection === 'transactions' ? 'active' : ''}>
                  <a href="#" onClick={() => setActiveSection('transactions')}>
                    <i className="fas fa-exchange-alt"></i>
                    <span>Transactions</span>
                  </a>
                </li>
                <li className={activeSection === 'cards' ? 'active' : ''}>
                  <a href="#" onClick={() => setActiveSection('cards')}>
                    <i className="fas fa-credit-card"></i>
                    <span>Mes cartes</span>
                  </a>
                </li>
                <li className={activeSection === 'transfers' ? 'active' : ''}>
                  <a href="#" onClick={() => setActiveSection('transfers')}>
                    <i className="fas fa-paper-plane"></i>
                    <span>Transferts</span>
                  </a>
                </li>
                <li className="separator"></li>
                <li>
                  <a href="#" onClick={() => setActiveSection('support')}>
                    <i className="fas fa-headset"></i>
                    <span>Aide & Support</span>
                  </a>
                </li>
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="dashboard-content">
            {/* Vue d'ensemble Section */}
            {activeSection === 'overview' && (
              <section className="dashboard-section active">
                <div className="section-header">
                  <h2>Bonjour, {userData.name} !</h2>
                  <p className="date-display">{getCurrentDate()}</p>
                </div>

                <div className="summary-cards">
                  <div className="summary-card">
                    <div className="card-icon blue">
                      <i className="fas fa-wallet"></i>
                    </div>
                    <div className="card-details">
                      <span className="card-label">Solde disponible</span>
                      <span className="card-value">{formatCurrency(userData.balance)}</span>
                    </div>
                  </div>

                  <div className="summary-card">
                    <div className="card-icon green">
                      <i className="fas fa-arrow-up"></i>
                    </div>
                    <div className="card-details">
                      <span className="card-label">Revenus</span>
                      <span className="card-value">{formatCurrency(userData.revenue)}</span>
                    </div>
                  </div>

                  <div className="summary-card">
                    <div className="card-icon red">
                      <i className="fas fa-arrow-down"></i>
                    </div>
                    <div className="card-details">
                      <span className="card-label">Dépenses</span>
                      <span className="card-value">{formatCurrency(userData.expenses)}</span>
                    </div>
                  </div>

                  <div className="summary-card">
                    <div className="card-icon purple">
                      <i className="fas fa-credit-card"></i>
                    </div>
                    <div className="card-details">
                      <span className="card-label">Cartes actives</span>
                      <span className="card-value">{userData.activeCards}</span>
                    </div>
                  </div>
                </div>

                <div className="quick-actions">
                  <h3>Actions rapides</h3>
                  <div className="action-buttons">
                    <button className="action-btn" onClick={() => setShowTransferModal(true)}>
                      <i className="fas fa-paper-plane"></i>
                      <span>Transférer</span>
                    </button>
                    <button className="action-btn">
                      <i className="fas fa-plus-circle"></i>
                      <span>Recharger</span>
                    </button>
                    <button className="action-btn">
                      <i className="fas fa-hand-holding-usd"></i>
                      <span>Demander</span>
                    </button>
                  </div>
                </div>

                <div className="recent-transactions">
                  <div className="section-header">
                    <h3>Transactions récentes</h3>
                  </div>
                  <div className="transactions-list">
                    {userData.transactions.map(transaction => (
                      <div key={transaction.id} className="transaction-item">
                        <div className="transaction-icon">
                          <i className={`fas fa-${transaction.type === 'sent' ? 'arrow-up' : 'arrow-down'}`}></i>
                        </div>
                        <div className="transaction-details">
                          <span className="transaction-title">
                            {transaction.type === 'sent' 
                              ? `Envoi à ${transaction.recipient}` 
                              : `Réception de ${transaction.sender}`}
                          </span>
                          <span className="transaction-date">{transaction.date}</span>
                        </div>
                        <div className={`transaction-amount ${transaction.type === 'sent' ? 'negative' : 'positive'}`}>
                          {transaction.type === 'sent' ? '-' : '+'}{formatCurrency(transaction.amount)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Transactions Section */}
            {activeSection === 'transactions' && (
              <section className="dashboard-section">
                <div className="section-header">
                  <h2>Toutes les transactions</h2>
                </div>
                <div className="transactions-list">
                  {userData.transactions.map(transaction => (
                    <div key={transaction.id} className="transaction-item">
                      <div className="transaction-icon">
                        <i className={`fas fa-${transaction.type === 'sent' ? 'arrow-up' : 'arrow-down'}`}></i>
                      </div>
                      <div className="transaction-details">
                        <span className="transaction-title">
                          {transaction.type === 'sent' 
                            ? `Envoi à ${transaction.recipient}` 
                            : `Réception de ${transaction.sender}`}
                        </span>
                        <span className="transaction-date">{transaction.date}</span>
                      </div>
                      <div className={`transaction-amount ${transaction.type === 'sent' ? 'negative' : 'positive'}`}>
                        {transaction.type === 'sent' ? '-' : '+'}{formatCurrency(transaction.amount)}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Mes Cartes Section */}
            {activeSection === 'cards' && (
              <section className="dashboard-section">
                <div className="section-header">
                  <h2>Mes cartes</h2>
                  <button className="btn btn-secondary">
                    <i className="fas fa-plus"></i> Ajouter une carte
                  </button>
                </div>
                <div className="cards-grid">
                  {userData.cards.map(card => (
                    <div key={card.id} className="card-item">
                      <div className={`card-preview ${card.type.toLowerCase()}`}>
                        <div className="card-chip"></div>
                        <div className="card-number">{card.number}</div>
                        <div className="card-holder">{card.holder}</div>
                        <div className="card-expiry">{card.expiry}</div>
                        <div className="card-type">{card.type}</div>
                      </div>
                      <div className="card-actions">
                        <button className="card-action" title="Définir par défaut">
                          <i className="fas fa-star"></i>
                        </button>
                        <button className="card-action" title="Geler la carte">
                          <i className="fas fa-snowflake"></i>
                        </button>
                        <button className="card-action" title="Supprimer">
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Transferts Section */}
            {activeSection === 'transfers' && (
              <section className="dashboard-section">
                <div className="section-header">
                  <h2>Effectuer un transfert</h2>
                </div>
                <Main 
                  transferData={transferData}
                  onTransferChange={handleTransferChange}
                  onTransfer={handleTransfer}
                  userCards={userData.cards}
                  calculateTotal={calculateTotal}
                  formatCurrency={formatCurrency}
                />
              </section>
            )}

            {/* Support Section */}
            {activeSection === 'support' && (
              <section className="dashboard-section">
                <div className="section-header">
                  <h2>Aide & Support</h2>
                </div>
                <div className="support-content">
                  <h3>Comment pouvons-nous vous aider ?</h3>
                  <p>Notre équipe est là pour vous assister 24/7</p>
                  <div style={{ marginTop: '20px' }}>
                    <h4>Contactez-nous :</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      <li style={{ padding: '10px 0' }}>📞 Téléphone: +212 5XX XXX XXX</li>
                      <li style={{ padding: '10px 0' }}>✉️ Email: support@e-wallet.com</li>
                      <li style={{ padding: '10px 0' }}>💬 Chat en ligne disponible 24/7</li>
                    </ul>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </main>

      {/* Transfer Modal */}
      {showTransferModal && (
        <div className="modal show">
          <div className="modal-content">
            <div className="modal-header">
              <h3><i className="fas fa-paper-plane"></i> Effectuer un transfert</h3>
              <button className="modal-close" onClick={() => setShowTransferModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <form className="transfer-form" onSubmit={handleTransfer}>
                <div className="form-group">
                  <label>
                    <i className="fas fa-user"></i> Bénéficiaire
                  </label>
                  <input 
                    type="text"
                    name="beneficiary"
                    value={transferData.beneficiary}
                    onChange={handleTransferChange}
                    placeholder="Nom du bénéficiaire"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <i className="fas fa-credit-card"></i> Depuis ma carte
                  </label>
                  <select 
                    name="sourceCard"
                    value={transferData.sourceCard}
                    onChange={handleTransferChange}
                    required
                  >
                    <option value="">Sélectionner une carte</option>
                    {userData.cards.map(card => (
                      <option key={card.id} value={card.id}>
                        {card.type} - {card.number}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    <i className="fas fa-euro-sign"></i> Montant
                  </label>
                  <div className="amount-input">
                    <input 
                      type="number"
                      name="amount"
                      min="1"
                      step="0.01"
                      placeholder="0.00"
                      value={transferData.amount}
                      onChange={handleTransferChange}
                      required
                    />
                    <span className="currency">MAD</span>
                  </div>
                </div>

                <div className="form-options">
                  <div className="checkbox-group">
                    <input 
                      type="checkbox"
                      name="saveBeneficiary"
                      checked={transferData.saveBeneficiary}
                      onChange={handleTransferChange}
                    />
                    <label>Enregistrer ce bénéficiaire</label>
                  </div>

                  <div className="checkbox-group">
                    <input 
                      type="checkbox"
                      name="instantTransfer"
                      checked={transferData.instantTransfer}
                      onChange={handleTransferChange}
                    />
                    <label>Transfert instantané <span className="fee-badge">+13.4 MAD</span></label>
                  </div>
                </div>

                <div className="transfer-summary">
                  <h4>Récapitulatif</h4>
                  <div className="summary-row">
                    <span>Montant :</span>
                    <span>{transferData.amount || 0} MAD</span>
                  </div>
                  <div className="summary-row">
                    <span>Frais :</span>
                    <span>{transferData.instantTransfer ? '13.4' : '0'} MAD</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total à débiter :</span>
                    <span>{calculateTotal()} MAD</span>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowTransferModal(false)}>
                    Annuler
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <i className="fas fa-paper-plane"></i> Transférer
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <footer>
        <p>&copy; 2026 E-Wallet. Tous droits réservés.</p>
      </footer>
    </>
  )
}