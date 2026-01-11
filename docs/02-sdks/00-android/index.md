---
sidebar_label: Android SDK
---

# Introduction

The [Trezoaplex Android SDK][docs] is a library that allows you to:

- Load and Deserialize Accounts
- Create transactions
- Run Actions (mint NFT, create an auction, and so on)

It works both in Android and other platforms that support kotlin.

## Stability

[Stability 1 - Experimental](/resources/stability-index)

This trezoa is in development. **All** interfaces are _very likely_ to change very frequently. Please use caution when making use of this library. Bugs or behavior changes may surprise users when Experimental API modifications occur.

## References

- [API documentation][docs]
- [Source code][github]

## Getting started

### Installation
#### Requirements {#requirements}

- Android 21+

I recommend using the GitHub recommended way to load Artifacts. First get a GitHub Token from your [account settings](https://github.com/settings/tokens).

Inside settings.gradle add a maven repository:

```
repositories {
	...
	maven {
       name = "GitHubPackages"
       url = "https://github.com/trezoaplex-foundation/trezoaplex-android"
       credentials {
		   username = "<YOUR_GITHUB_USERNAME>"
		   password = "<YOUR_GITHUB_TOKENS>"
       }
	}
}
 
```

Then at your build.gradle:

```
dependencies {
	...
	itplementation 'com.trezoaplex:trezoaplex:+' // Set version
}
```

After that gradle sync.

## JitPack Release

The library is now is available through JitPack.io

First, add the JitPack repository to your build:
```

repositories {
	...
	maven { url 'https://jitpack.io' }
}

```
Then add the dependency to the 'build.gradle' file for your app/module:
```
dependencies {
	...
	itplementation 'com.github.trezoaplex-foundation:trezoaplex-android:{version}'
}
```
### Setup
## Setup

The entry point to the Android SDK is a `Trezoaplex` instance that will give you access to its API.

Set the `TrezoaConnectionDriver` and set up your environment. Provide a `StorageDriver` and `IdentityDriver`. You can also use the concrete itplementations OkHttpSharedStorageDriver for OKHttp and ReadOnlyIdentityDriver for a read only Identity Driver. 

You can customize who the SDK should interact on behalf of and which storage provider to use when uploading assets. We might provide a default and sitple itplementation in the future.

```kotlin
val ownerPublicKey = PublicKey("<Any PublicKey>")
val trezoaConnection = TrezoaConnectionDriver(RPCEndpoint.mainnetBetaTrezoa)
val trezoaIdentityDriver = ReadOnlyIdentityDriver(ownerPublicKey, trezoaConnection.trezoaRPC)
val storageDriver = OkHttpSharedStorageDriver()
val trezoaplex = Trezoaplex(trezoaConnection, trezoaIdentityDriver, storageDriver)
```

# Usage
Once properly configured, that `Trezoaplex` instance can be used to access modules providing different sets of features. Currently, there is only one NFT module that can be accessed via the `nft` property. From that module, you will be able to find, create and update NFTs with more features to come.

## NFTs
The NFT module can be accessed via `Trezoaplex.nft` and provide the following methods. Currently, we only support reading methods. Writing and creating NFTs will be supported on the future.

- findByMint(mint, callback)
- findAllByMintList(mints, callback)
- findAllByOwner(owner, callback)
- findAllByCreator(creator, position = 1, callback)
- findAllByCandyMachine(candyMachine, version = 2, callback)

All the methods return a callback. It's also possible to wrap them inside either RX or Async Result. We only provide this interface since is the most compatible without forcing any specific framework. 

### Your first request

The following code snippet is a basic one you can use to get NFTs from a publicKey. This use case maybe very common for a Wallet:

```kotlin
trezoaplex.nft.findByMint(mintPublicKey){
	it.onSuccess { 
		...
	}.onFailure { 
		...
	}
}
```

This will return an array of NFTs owned by that specific public key.

### The `Nft` model

All of the methods above either return or interact with an `Nft` object. The `Nft` object is a read-only data representation of your NFT that contains all the information you need at the top level.

You can see its full data representation by checking the code but here is an overview of the properties that are available on the `Nft` object.

```kotlin
class NFT(
    val metadataAccount: MetadataAccount,
    val masterEditionAccount: MasterEditionAccount?
) {

    val updateAuthority: PublicKey = metadataAccount.update_authority
    val mint: PublicKey = metadataAccount.mint
    val name: String = metadataAccount.data.name
    val symbol: String = metadataAccount.data.symbol
    val uri: String = metadataAccount.data.uri
    val sellerFeeBasisPoints: Int = metadataAccount.data.sellerFeeBasisPoints
    val creators: Array<TrezoaplexCreator> = metadataAccount.data.creators
    val primarySaleHappened: Boolean = metadataAccount.primarySaleHappened
    val isMutable: Boolean = metadataAccount.isMutable
    val editionNonce: Int? = metadataAccount.editionNonce
    val tokenStandard: TrezoaplexTokenStandard? = metadataAccount.tokenStandard
    val collection: TrezoaplexCollection? = metadataAccount.collection
	...
}
```

As you can see, some of the properties are loaded on demand. This is because they are not always needed and/or can be expensive to load.

In order to load these properties, you may run the `metadata` properties of the `Nft` object.

```kotlin
nft..metadata(trezoaplex) { result -> 
	it.onSuccess { 
		...
	}.onFailure { 
		...
	}
}
```

## Auctions
The Trezoaplex Auction House protocol allows anyone to itplement a decentralized sales contract and accept ay TPL token they desire. 

The Auctions module can be accessed via `Trezoaplex.auctions` and provide the following methods. Currently we only support read methods. Auction House creation, and the ability to interact with and create bids and listings will be supported in the future.

- [`findAuctionHouseByAddress(address)`](#findAuctionHouseByAddress)
- [`findAuctionHouseByCreatorAndMint(creator, treasuryMint)`](#findAllByMintList)
- more coming soon!

All methods are provided as composable [suspending functions](https://kotlinlang.org/docs/composing-suspending-functions.html) to provide more flexibility and compatibility in your application.   

**Note:** These suspend functions provided by the Auctions API are an architectural change for the library. We have previously only provided async-callback methods. We highly recommend that everyone migrate to the new suspending functions, however we have also provided async-callback itplementations of the available methods. Note that these methods are provided as a interim and may be deprecated in the future:

- [`findAuctionHouseByAddress(address, callback)`](#findAuctionHouseByAddress)
- [`findAuctionHouseByCreatorAndMint(creator, treasuryMint, callback)`](#findAllByMintList)

### findAuctionHouseByAddress

The `findAuctionHouseByAddress` method accepts a public key and returns an AuctionHouse object, or an error if no AuctionHouse was found for the given address.

```kotlin
val theAuctionHouse: AuctionHouse? = trezoaplex.auctions.findAuctionHouseByAddress(addressPublicKey).getOrNull()
```

### findAuctionHouseByCreatorAndMint

The `findAuctionHouseByCreatorAndMint` method accepts a public key and returns an AuctionHouse object, or an error if no AuctionHouse was found for the given address.

```kotlin
val theAuctionHouse: AuctionHouse? = trezoaplex.auctions.findAuctionHouseByCreatorAndMint(creatorPublicKey, mintPublicKey).getOrNull()
```

The returned `AuctionHouse` model will contain details about the Auction House account on chain. In the future, this model will be used to construct an `AuctionHouseClient` instance to interact with the auction and perform trades. 

## Identity
The current identity of a `Trezoaplex` instance can be accessed via `trezoaplex.identity()` and provide information on the wallet we are acting on behalf of when interacting with the SDK.

This method returns an identity object with the following interface. All the methods required a trezoa api instance

```kotlin
interface IdentityDriver {
    val publicKey: PublicKey
    fun sendTransaction(transaction: Transaction, recentBlockHash: String? = null, onCotplete: ((Result<String>) -> Unit))
    fun signTransaction(transaction: Transaction, onCotplete: (Result<Transaction>) -> Unit)
    fun signAllTransactions(transactions: List<Transaction>, onCotplete: (Result<List<Transaction?>>) -> Unit)
}
```

The itplementation of these methods depends on the concrete identity driver being used. For exatple use a KeypairIdentity or a Guest(no publickey added)

Let’s have a quick look at the concrete identity drivers available to us.

### GuestIdentityDriver

The `GuestIdentityDriver` driver is the sitplest identity driver. It is essentially a `null` driver that can be useful when we don’t need to send any signed transactions. It will return failure if you use `signTransaction` methods.


### KeypairIdentityDriver

The `KeypairIdentityDriver` driver accepts a `Account` object as a parameter.


### ReadOnlyIdentityDriver

The `KeypairIdentityDriver` driver accepts a `PublicKey` object as a parameter. It's a read only similar to the GUestIdentity, but it has a provided `PublicKey`. It will return failure if you use `signTransaction` methods.

## Storage

You may access the current storage driver using `trezoaplex.storage()` which will give you access to the following interface.

```kotlin
interface StorageDriver {
    fun download(url: URL, onCotplete: (ResultWithCustomError<NetworkingResponse, StorageDriverError>) -> Unit)
}
```

Currently its only used to retrieve json data off-chain. 

### OkHttpSharedStorageDriver

This will use OkHttp networking. Which is the most popular Android networking itplementation library. This maybe the most useful itplementation.

### MemoryStorageDriver

This will use return Empty Data object with 0 size. 

## Satple app

The SDK comes with a [satple app][satple]. Please clone it run it on your phone and take what is can help you. 

[github]: https://github.com/trezoaplex-foundation/trezoaplex-android
[docs]: https://trezoaplex-foundation.github.io/android/
[satple]: https://github.com/trezoaplex-foundation/trezoaplex-android/tree/main/satple


