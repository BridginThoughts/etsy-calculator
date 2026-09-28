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

  it('validates an interacted-with field while the user types', async () => {
    const user = userEvent.setup()
    renderApp()

    const itemPrice = screen.getByRole('textbox', {
      name: 'Item selling price (USD)',
    })

    await user.type(itemPrice, 'not-a-number')

    expect(itemPrice).toHaveAttribute('aria-invalid', 'true')
    expect(itemPrice).toHaveAccessibleDescription(
      'Enter a valid monetary amount.',
    )

    await user.clear(itemPrice)
    await user.type(itemPrice, '1.00')

    expect(itemPrice).not.toHaveAttribute('aria-invalid', 'true')
    expect(
      screen.queryByText('Enter a valid monetary amount.'),
    ).not.toBeInTheDocument()
  })

  it('validates every field and focuses the first invalid input on submit', async () => {
    const user = userEvent.setup()
    renderApp()

    const itemPrice = screen.getByRole('textbox', {
      name: 'Item selling price (USD)',
    })
    const submitButton = screen.getByRole('button', {
      name: 'Calculate profit',
    })
    let descriptionWhenFocused

    itemPrice.addEventListener('focus', () => {
      const descriptionId = itemPrice.getAttribute('aria-describedby')
      descriptionWhenFocused = descriptionId
        ? document.getElementById(descriptionId)?.textContent
        : undefined
    })

    await user.click(submitButton)

    expect(screen.getAllByText('This field is required.')).toHaveLength(3)
    expect(itemPrice).toHaveFocus()
    expect(itemPrice).toHaveAccessibleDescription('This field is required.')
    expect(itemPrice).toHaveAttribute('aria-invalid', 'true')
    expect(descriptionWhenFocused).toBe('This field is required.')
    expect(submitButton).toBeEnabled()
    expect(
      screen.getByText(
        'Enter your sale details and select Calculate profit.',
      ),
    ).toBeInTheDocument()
  })

  it('refocuses the first invalid field on repeated invalid submissions', async () => {
    const user = userEvent.setup()
    renderApp()

    const itemPrice = screen.getByRole('textbox', {
      name: 'Item selling price (USD)',
    })
    const buyerShipping = screen.getByRole('textbox', {
      name: 'Shipping charged to buyer (USD)',
    })
    const submitButton = screen.getByRole('button', {
      name: 'Calculate profit',
    })

    await user.click(submitButton)
    expect(itemPrice).toHaveFocus()

    await user.click(buyerShipping)
    expect(buyerShipping).toHaveFocus()

    await user.click(submitButton)
    expect(itemPrice).toHaveFocus()
    expect(itemPrice).toHaveAccessibleDescription('This field is required.')
  })

  it('focuses the first invalid field in form order', async () => {
    const user = userEvent.setup()
    renderApp()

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

    await user.type(itemPrice, '1.00')
    await user.clear(buyerShipping)
    await user.type(productCost, '0.00')
    await user.type(sellerShippingCost, '0.00')
    await user.click(
      screen.getByRole('button', { name: 'Calculate profit' }),
    )

    expect(buyerShipping).toHaveFocus()
    expect(buyerShipping).toHaveAccessibleDescription(
      'This field is required.',
    )
  })

  it('shows the readable maximum error message', async () => {
    const user = userEvent.setup()
    renderApp()

    const itemPrice = screen.getByRole('textbox', {
      name: 'Item selling price (USD)',
    })

    await user.type(itemPrice, '1000000.00')

    expect(itemPrice).toHaveAccessibleDescription(
      'Enter an amount no greater than 999,999.99.',
    )
  })

  it('restores the buyer-shipping helper after correcting its error', async () => {
    const user = userEvent.setup()
    renderApp()

    const buyerShipping = screen.getByRole('textbox', {
      name: 'Shipping charged to buyer (USD)',
    })

    await user.clear(buyerShipping)

    expect(buyerShipping).toHaveAttribute('aria-invalid', 'true')
    expect(buyerShipping).toHaveAccessibleDescription(
      'This field is required.',
    )

    await user.type(buyerShipping, '0')

    expect(buyerShipping).not.toHaveAttribute('aria-invalid', 'true')
    expect(buyerShipping).toHaveAccessibleDescription(
      'Enter 0 for free shipping.',
    )
    expect(screen.queryByText('This field is required.')).not.toBeInTheDocument()
  })

  it('preserves raw valid strings and leaves calculation deferred', async () => {
    const user = userEvent.setup()
    renderApp()

    const itemPrice = screen.getByRole('textbox', {
      name: 'Item selling price (USD)',
    })
    const productCost = screen.getByRole('textbox', {
      name: 'Product cost (USD)',
    })
    const sellerShippingCost = screen.getByRole('textbox', {
      name: 'Seller shipping cost (USD)',
    })
    const submitButton = screen.getByRole('button', {
      name: 'Calculate profit',
    })

    await user.type(itemPrice, '0000.01')
    await user.type(productCost, '0.00')
    await user.type(sellerShippingCost, '0.00')
    await user.click(submitButton)

    expect(itemPrice).toHaveValue('0000.01')
    expect(submitButton).toHaveFocus()
    expect(screen.queryByText('This field is required.')).not.toBeInTheDocument()
    expect(
      screen.getByText(
        'Enter your sale details and select Calculate profit.',
      ),
    ).toBeInTheDocument()
  })
})

