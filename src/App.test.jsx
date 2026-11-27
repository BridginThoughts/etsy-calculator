import { ThemeProvider } from '@mui/material'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import App from './App.jsx'
import theme from './theme.js'

const DISCLAIMER =
  'Estimates are for a single US Etsy sale in USD. Sales tax and optional fees, including Offsite Ads, Etsy Ads, and currency conversion fees, are not included.'

const RESULT_LABELS = [
  'Sale total (before tax)',
  'Listing fee',
  'Transaction fee',
  'Processing fee',
  'Total cost',
]

function renderApp() {
  return render(
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>,
  )
}

function getInputs() {
  return {
    itemPrice: screen.getByRole('textbox', {
      name: 'Item selling price (USD)',
    }),
    buyerShipping: screen.getByRole('textbox', {
      name: 'Shipping charged to buyer (USD)',
    }),
    productCost: screen.getByRole('textbox', {
      name: 'Product cost (USD)',
    }),
    sellerShippingCost: screen.getByRole('textbox', {
      name: 'Seller shipping cost (USD)',
    }),
  }
}

async function fillForm(user, values) {
  const inputs = getInputs()

  for (const [fieldName, value] of Object.entries(values)) {
    await user.clear(inputs[fieldName])
    await user.type(inputs[fieldName], value)
  }

  return inputs
}

function expectResultBreakdown(outcomeLabel, expectedAmounts) {
  const resultsRegion = screen.getByRole('region', {
    name: 'Calculation results',
  })

  expect(
    within(resultsRegion)
      .getAllByRole('term')
      .map((term) => term.textContent),
  ).toEqual([...RESULT_LABELS, outcomeLabel])
  expect(
    within(resultsRegion)
      .getAllByRole('definition')
      .map((definition) => definition.textContent),
  ).toEqual(expectedAmounts)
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

    expect(
      resultsRegion.querySelector('[aria-live="polite"]'),
    ).toBeInTheDocument()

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
    expect(screen.queryByText(DISCLAIMER)).not.toBeInTheDocument()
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

  it('calculates the approved free-shipping example and leaves focus on the clicked action', async () => {
    const user = userEvent.setup()
    renderApp()

    const inputs = await fillForm(user, {
      itemPrice: '21.00',
      buyerShipping: '0.00',
      productCost: '2.00',
      sellerShippingCost: '5.99',
    })
    const submitButton = screen.getByRole('button', {
      name: 'Calculate profit',
    })

    await user.click(submitButton)

    expect(inputs.itemPrice).toHaveValue('21.00')
    expect(submitButton).toHaveFocus()
    expectResultBreakdown('Estimated profit', [
      '$21.00',
      '$0.20',
      '$1.37',
      '$0.88',
      '$10.44',
      '$10.56',
    ])

    const resultsRegion = screen.getByRole('region', {
      name: 'Calculation results',
    })
    const disclaimer = within(resultsRegion).getByText(DISCLAIMER)
    const liveRegion = resultsRegion.querySelector('[aria-live="polite"]')
    const calculatedProfit = within(resultsRegion).getByText('$10.56')

    expect(disclaimer).toBeInTheDocument()
    expect(liveRegion).toContainElement(calculatedProfit)
    expect(liveRegion).not.toContainElement(disclaimer)
  })

  it('calculates the approved buyer-paid-shipping example without moving focus after Enter submission', async () => {
    const user = userEvent.setup()
    renderApp()

    const inputs = await fillForm(user, {
      itemPrice: '20.00',
      buyerShipping: '5.00',
      productCost: '2.00',
      sellerShippingCost: '5.99',
    })

    await user.click(inputs.itemPrice)
    await user.keyboard('{Enter}')

    expect(inputs.itemPrice).toHaveFocus()
    expectResultBreakdown('Estimated profit', [
      '$25.00',
      '$0.20',
      '$1.63',
      '$1.00',
      '$10.82',
      '$14.18',
    ])
  })

  it.each([
    {
      name: 'break-even',
      inputs: {
        itemPrice: '10.00',
        buyerShipping: '0.00',
        productCost: '8.60',
        sellerShippingCost: '0.00',
      },
      label: 'Break-even',
      amounts: ['$10.00', '$0.20', '$0.65', '$0.55', '$10.00', '$0.00'],
    },
    {
      name: 'loss',
      inputs: {
        itemPrice: '5.00',
        buyerShipping: '0.00',
        productCost: '4.00',
        sellerShippingCost: '3.00',
      },
      label: 'Estimated loss',
      amounts: ['$5.00', '$0.20', '$0.33', '$0.40', '$7.93', '$2.93'],
    },
  ])('renders the approved $name result', async ({ amounts, inputs, label }) => {
    const user = userEvent.setup()
    renderApp()

    await fillForm(user, inputs)
    await user.click(
      screen.getByRole('button', { name: 'Calculate profit' }),
    )

    expectResultBreakdown(label, amounts)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it.each([
    {
      name: 'minimum',
      inputs: {
        itemPrice: '0.01',
        buyerShipping: '0.00',
        productCost: '0.00',
        sellerShippingCost: '0.00',
      },
      amounts: ['$0.01', '$0.20', '$0.00', '$0.25', '$0.45', '$0.44'],
    },
    {
      name: 'maximum',
      inputs: {
        itemPrice: '999999.99',
        buyerShipping: '999999.99',
        productCost: '999999.99',
        sellerShippingCost: '999999.99',
      },
      amounts: [
        '$1,999,999.98',
        '$0.20',
        '$130,000.00',
        '$60,000.25',
        '$2,190,000.43',
        '$190,000.45',
      ],
    },
  ])('calculates the approved $name valid-input boundary', async ({
    amounts,
    inputs,
  }) => {
    const user = userEvent.setup()
    renderApp()

    await fillForm(user, inputs)
    await user.click(
      screen.getByRole('button', { name: 'Calculate profit' }),
    )

    expectResultBreakdown('Estimated loss', amounts)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('retains and labels the previous result as outdated until recalculation succeeds', async () => {
    const user = userEvent.setup()
    renderApp()

    const inputs = await fillForm(user, {
      itemPrice: '21.00',
      buyerShipping: '0.00',
      productCost: '2.00',
      sellerShippingCost: '5.99',
    })
    await user.click(
      screen.getByRole('button', { name: 'Calculate profit' }),
    )

    await user.clear(inputs.itemPrice)
    await user.type(inputs.itemPrice, '20.00')
    await user.clear(inputs.itemPrice)
    await user.type(inputs.itemPrice, '21.00')

    const resultsRegion = screen.getByRole('region', {
      name: 'Calculation results',
    })
    const liveRegion = resultsRegion.querySelector('[aria-live="polite"]')
    const staleMessage = screen.getByText(
      'Inputs have changed. Recalculate to update these results.',
    )

    expect(inputs.itemPrice).toHaveValue('21.00')
    expect(staleMessage).toBeInTheDocument()
    expect(liveRegion).toContainElement(staleMessage)
    expect(
      screen.getByRole('button', { name: 'Recalculate' }),
    ).toBeInTheDocument()
    expectResultBreakdown('Estimated profit', [
      '$21.00',
      '$0.20',
      '$1.37',
      '$0.88',
      '$10.44',
      '$10.56',
    ])

    await user.clear(inputs.itemPrice)
    await user.type(inputs.itemPrice, '20.00')
    await user.clear(inputs.buyerShipping)
    await user.type(inputs.buyerShipping, '5.00')

    expect(
      screen.getByText(
        'Inputs have changed. Recalculate to update these results.',
      ),
    ).toBeInTheDocument()
    expectResultBreakdown('Estimated profit', [
      '$21.00',
      '$0.20',
      '$1.37',
      '$0.88',
      '$10.44',
      '$10.56',
    ])

    const recalculateButton = screen.getByRole('button', {
      name: 'Recalculate',
    })
    await user.click(recalculateButton)

    expect(recalculateButton).toHaveFocus()
    expect(
      screen.queryByText(
        'Inputs have changed. Recalculate to update these results.',
      ),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Calculate profit' }),
    ).toBeInTheDocument()
    expectResultBreakdown('Estimated profit', [
      '$25.00',
      '$0.20',
      '$1.63',
      '$1.00',
      '$10.82',
      '$14.18',
    ])
  })

  it('preserves the previous result when recalculation inputs are invalid', async () => {
    const user = userEvent.setup()
    renderApp()

    const inputs = await fillForm(user, {
      itemPrice: '21.00',
      buyerShipping: '0.00',
      productCost: '2.00',
      sellerShippingCost: '5.99',
    })
    await user.click(
      screen.getByRole('button', { name: 'Calculate profit' }),
    )

    await user.clear(inputs.productCost)
    await user.click(screen.getByRole('button', { name: 'Recalculate' }))

    expect(inputs.productCost).toHaveFocus()
    expect(inputs.productCost).toHaveAccessibleDescription(
      'This field is required.',
    )
    expect(
      screen.getByRole('button', { name: 'Recalculate' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Inputs have changed. Recalculate to update these results.',
      ),
    ).toBeInTheDocument()
    expectResultBreakdown('Estimated profit', [
      '$21.00',
      '$0.20',
      '$1.37',
      '$0.88',
      '$10.44',
      '$10.56',
    ])
  })
})

