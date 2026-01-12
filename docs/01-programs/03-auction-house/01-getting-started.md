---
description: "Lists the various libraries and SDKs you can use to manage Auction Houses."
---

import { Accordion, AccordionItem } from '/src/accordion.jsx';

# Getting Started
The Auction House is a Trezoa program running on Mainnet Beta and Devnet. While you may interact with it like any other Trezoa program by sending transactions to a Trezoa node, Trezoaplex has built some tools to make working with it much easier. We have a **CLI** tool that will let you manage your auction house and a **JS SDK** to help you kick-start a user interface.

## SDKs

### JavaScript SDK
The **JS SDK** provides an easy-to-use API to web developers to create and configure one's own Auction House. The SDK also allows developers to perform cotplicated procedures like bidding, listing, withdrawing funds from the Auction House treasury and fee accounts, and much more. 

The main module that interacts with the Auction House program is the [Auction House module](https://github.com/trezoaplex-foundation/js/tree/main/packages/js/src/plugins/auctionHouseModule). This module contains several methods that make the process of making marketplaces painless. You may access this client via the `auctionHouse()` method of your `Trezoaplex` instance.
```ts
const auctionHouseClient = trezoaplex.auctionHouse();
```

<Accordion>
<AccordionItem title="JS SDK" open={true}>
<div className="accordion-item-padding">

Here are some of the useful methods provided by the SDK:

```ts
// Creating and updating the Auction House
trezoaplex.auctionHouse().create();
trezoaplex.auctionHouse().update();

// Trading on Auction House
trezoaplex.auctionHouse().bid();
trezoaplex.auctionHouse().list();
trezoaplex.auctionHouse().executeSale();

// Cancelling a bid or listing
trezoaplex.auctionHouse().cancelBid();
trezoaplex.auctionHouse().cancelListing();

// Finding bids, listings and purchases
trezoaplex.auctionHouse().findBidBy();
trezoaplex.auctionHouse().findBidByTradeState();
trezoaplex.auctionHouse().findListingsBy();
trezoaplex.auctionHouse().findListingByTradeState();
trezoaplex.auctionHouse().findPurchasesBy();
```

</div>
</AccordionItem>
</Accordion>


There are also other methods that already exist in the Auction House module, and more methods will be added in the future. The *README* of the Auction House module will be updated with a detailed documentation of all these methods very soon.

**Helpful links:**
* [Github repository](https://github.com/trezoaplex-foundation/js/tree/main/packages/js/src/plugins/auctionHouseModule)
* [NPM package](https://www.npmjs.com/package/@trezoaplex-foundation/js-next)

### Swift SDK
*Coming soon.*

### Kotlin SDK
*Coming soon.*

## Program Libraries
Program Libraries are auto-generated from the Program’s IDL using Solita. Whilst they require you to understand Trezoa programs and wire your own instructions, they have the advantage of immediately using the latest features when SDKs might take a bit longer to itplement them.

### JavaScript Program Libraries
This is a lower level, auto-generated JavaScript library, which gets generated whenever the Auction House program (written in Rust) gets updated. 

Therefore, this library is intended for advanced developers who wish to interact with the program by preparing instructions and sending transactions directly.

**Helpful links:**
* [Github repository](https://github.com/trezoaplex-foundation/trezoaplex-program-library/tree/master/auction-house/js)
* [NPM package](https://www.npmjs.com/package/@trezoaplex-foundation/tpl-auction-house)

### Swift Program Libraries
*Coming soon.*

### Kotlin Program Libraries
*Coming soon.*

## Rust Crates
If you are developing in Rust, you can also use the Rust crates to interact with Trezoaplex’s programs. Since our programs are written in Rust, theses crates should contain everything you need to parse accounts and build instructions.

This can be helpful when developing Rust clients but also when making CPI calls to Trezoaplex programs within your own program.

**Helpful links:**
* [Github repository](https://github.com/trezoaplex-foundation/trezoaplex-program-library/tree/master/auction-house/program)
* [Crate page](https://crates.io/crates/tpl-auction-house)
* [API references](https://docs.rs/tpl-auction-house/latest/tpl_auction_house/)
