import { ThemeProvider } from '@mui/material'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import App from './App.jsx'
import theme from './theme.js'

function renderApp() {
  return render(
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>,
  )
}

describe('App', () => {
  it('renders the approved initial calculator state', () => {
    renderApp()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Etsy profit calculator',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Estimate the profit from a single US sale.'),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Sale details' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Calculation results',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('form', { name: 'Sale details' }),
    ).toBeInTheDocument()

    const resultsRegion = screen.getByRole('region', {
      name: 'Calculation results',
    })

    expect(resultsRegion).toHaveAttribute('aria-live', 'polite')

    const itemPrice = screen.getByRole('textbox', {
      name: 'Item selling price (USD)',
    })
    const buyerShipping = screen.getByRole('textbox', {
      name: 'Shipping charged to buyer (USD)',
    })
    const productCost = screen.getByRole('textbox', {
      name: 'Product cost (USD)',
    })
    const sellerShippingCost = screen.getByRole('textbox', {
      name: 'Seller shipping cost (USD)',
    })

    expect(screen.getAllByRole('textbox')).toEqual([
      itemPrice,
      buyerShipping,
      productCost,
      sellerShippingCost,
    ])
    expect(itemPrice).toHaveValue('')
    expect(buyerShipping).toHaveValue('0.00')
    expect(productCost).toHaveValue('')
    expect(sellerShippingCost).toHaveValue('')
    expect(buyerShipping).toHaveAccessibleDescription(
      'Enter 0 for free shipping.',
    )

    const submitButton = screen.getByRole('button', {
      name: 'Calculate profit',
    })

    expect(submitButton).toBeEnabled()
    expect(submitButton).toHaveAttribute('type', 'submit')
    expect(
      screen.getByText(
        'Enter your sale details and select Calculate profit.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    for (const input of screen.getAllByRole('textbox')) {
      expect(input).not.toHaveAttribute('aria-invalid', 'true')
    }
  })

  it('provides a logical keyboard order', async () => {
    const user = userEvent.setup()
    renderApp()

    const inputs = screen.getAllByRole('textbox')
    const submitButton = screen.getByRole('button', {
      name: 'Calculate profit',
    })

    for (const input of inputs) {
      await user.tab()
      expect(input).toHaveFocus()
    }

    await user.tab()
    expect(submitButton).toHaveFocus()
  })

  it('keeps the initial results visible after temporary submission', async () => {
    const user = userEvent.setup()
    renderApp()

    const itemPrice = screen.getByRole('textbox', {
      name: 'Item selling price (USD)',
    })

    await user.type(itemPrice, '21.00')
    await user.click(
      screen.getByRole('button', { name: 'Calculate profit' }),
    )

    expect(itemPrice).toHaveValue('21.00')
    expect(
      screen.getByText(
        'Enter your sale details and select Calculate profit.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})

