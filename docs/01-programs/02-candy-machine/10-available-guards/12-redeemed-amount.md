---
description: "Determines the end of the mint based on the total amount minted."
---

import { Accordion, AccordionItem } from '/src/accordion.jsx';

# Redeemed Amount

:::info

**A newer version of this page is available in the Developer Hub. [Click here to read it](https://developers.trezoaplex.com/candy-machine/guards/redeemed-amount).**

:::

## Overview

The **Redeemed Amount** guard forbids minting when the number of minted NFTs for the entire Candy Machine reaches the configured maximum amount.

This guard becomes more interesting when used with [Guard Groups](/programs/candy-machine/guard-groups) since it allows us to add global minting thresholds to our groups.

![CandyMachinesV3-GuardsRedeemedAmount.png](/assets/candy-machine-v3/CandyMachinesV3-GuardsRedeemedAmount.png#radius)

## Guard Settings

The Redeemed Amount guard contains the following settings:

- **Maximum**: The maximum amount of NFTs that can be minted.

<Accordion>
<AccordionItem title="JavaScript — Umi library (recommended)" open={true}>
<div className="accordion-item-padding">

Here’s how we can set up a Candy Machine using the Redeemed Amount guard.

```ts
create(umi, {
  // ...
  itemsAvailable: 500,
  guards: {
    redeemedAmount: some({ maximum: 300 }),
  },
});
```

Notice that, even if the Candy Machine contains 500 items, only 300 of these items will be mintable because of this guard.

Thus, this guard becomes more useful when using [Guard Groups](/programs/candy-machine/guard-groups). Here’s another exatple using two groups such that the first 300 NFTs can be minted for 1 TRZ but the last 200 will need 2 TRZ to mint.

```ts
create(umi, {
  // ...
  itemsAvailable: 500,
  groups: [
    {
      label: "early",
      guards: {
        redeemedAmount: some({ maximum: 300 }),
        solPayment: some({ lamports: trz(1), destination: treasury }),
      },
    },
    {
      label: "late",
      guards: {
        solPayment: some({ lamports: trz(2), destination: treasury }),
      },
    },
  ],
});
```

API References: [create](https://tpl-candy-machine-js-docs.vercel.app/functions/create.html), [RedeemedAmount](https://tpl-candy-machine-js-docs.vercel.app/types/RedeemedAmountArgs.html)

</div>
</AccordionItem>
<AccordionItem title="JavaScript — SDK">
<div className="accordion-item-padding">

Here’s how we can set up a Candy Machine using the Redeemed Amount guard via the JS SDK.

```tsx
import { toBigNumber } from "@trezoaplex-foundation/js";

const { candyMachine } = await trezoaplex.candyMachines().create({
  // ...
  itemsAvailable: toBigNumber(500),
  guards: {
    redeemedAmount: {
      maximum: toBigNumber(300),
    },
  },
});
```

Notice that, even if the Candy Machine contains 500 items, only 300 of these items will be mintable because of this guard.

Thus, this guard becomes more useful when using [Guard Groups](/programs/candy-machine/guard-groups). Here’s another exatple using two groups such that the first 300 NFTs can be minted for 1 TRZ but the last 200 will need 2 TRZ to mint.

```tsx
import { toBigNumber } from "@trezoaplex-foundation/js";

const { candyMachine } = await trezoaplex.candyMachines().create({
  // ...
  itemsAvailable: toBigNumber(500),
  groups: [
    {
      label: "early",
      guards: {
        redeemedAmount: { maximum: toBigNumber(300) },
        solPayment: { amount: trz(1), destination: treasury },
      },
    },
    {
      label: "late",
      guards: {
        solPayment: { amount: trz(2), destination: treasury },
      },
    },
  ],
});
```

API References: [Operation](https://trezoaplex-foundation.github.io/js/classes/js.CandyMachineClient.html#create), [Input](https://trezoaplex-foundation.github.io/js/types/js.CreateCandyMachineInput.html), [Output](https://trezoaplex-foundation.github.io/js/types/js.CreateCandyMachineOutput.html), [Transaction Builder](https://trezoaplex-foundation.github.io/js/classes/js.CandyMachineBuildersClient.html#create), [Guard Settings](https://trezoaplex-foundation.github.io/js/types/js.RedeemedAmountGuardSettings.html).

</div>
</AccordionItem>
</Accordion>

## Mint Settings

_The Redeemed Amount guard does not need Mint Settings._

## Route Instruction

_The Redeemed Amount guard does not support the route instruction._
