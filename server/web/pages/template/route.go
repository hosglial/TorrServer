package template

import (
	"github.com/gin-gonic/gin"
)

func RouteWebPages(route gin.IRouter) {
	route.GET("/", func(c *gin.Context) {
		serve(c, Indexhtml, `"3843e28b39457807401b7f83d44f59ad"`, "text/html; charset=utf-8", false)
	})

	route.GET("/apple-splash-1125-2436.jpg", func(c *gin.Context) {
		serve(c, Applesplash11252436jpg, `"6e8e3c12e47c11343ce33be9fb32e1bc"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-1136-640.jpg", func(c *gin.Context) {
		serve(c, Applesplash1136640jpg, `"d91787b54b82f9a0e8256dd034619c0f"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-1170-2532.jpg", func(c *gin.Context) {
		serve(c, Applesplash11702532jpg, `"5d3e650e40d9b645c299afba360924d9"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-1242-2208.jpg", func(c *gin.Context) {
		serve(c, Applesplash12422208jpg, `"bd0e386fb8d4b96242395d48500271a4"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-1242-2688.jpg", func(c *gin.Context) {
		serve(c, Applesplash12422688jpg, `"bd210d6fbf25b4dc21d457110e95f119"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-1284-2778.jpg", func(c *gin.Context) {
		serve(c, Applesplash12842778jpg, `"e7a1fbd99c14101226e8ede39dad0e82"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-1334-750.jpg", func(c *gin.Context) {
		serve(c, Applesplash1334750jpg, `"f8f7778258d1ae28a7d80fa76359592d"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-1536-2048.jpg", func(c *gin.Context) {
		serve(c, Applesplash15362048jpg, `"2f49c59d824b5247e309eba1d9e1c9b0"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-1620-2160.jpg", func(c *gin.Context) {
		serve(c, Applesplash16202160jpg, `"0263191c7a655c886d6b4f9c66b7575c"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-1668-2224.jpg", func(c *gin.Context) {
		serve(c, Applesplash16682224jpg, `"b96ecfc268c91d971dcf0053717cf696"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-1668-2388.jpg", func(c *gin.Context) {
		serve(c, Applesplash16682388jpg, `"6dfa546aebda18d8b401f22bd0e14b77"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-1792-828.jpg", func(c *gin.Context) {
		serve(c, Applesplash1792828jpg, `"ee6bed34e2fd459d8942f915fcea8ac7"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-2048-1536.jpg", func(c *gin.Context) {
		serve(c, Applesplash20481536jpg, `"72c0913264caa66e13ac71694601b4af"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-2048-2732.jpg", func(c *gin.Context) {
		serve(c, Applesplash20482732jpg, `"91f1fb6a259a784928730183b25c1379"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-2160-1620.jpg", func(c *gin.Context) {
		serve(c, Applesplash21601620jpg, `"3237789abf1a92524708ea12a0185329"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-2208-1242.jpg", func(c *gin.Context) {
		serve(c, Applesplash22081242jpg, `"9505475d49cf8fd40e378adc57794229"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-2224-1668.jpg", func(c *gin.Context) {
		serve(c, Applesplash22241668jpg, `"dc914807e88e588edd38acd1a3e756cd"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-2388-1668.jpg", func(c *gin.Context) {
		serve(c, Applesplash23881668jpg, `"49d40d9f892a1a70e5f98a8049876490"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-2436-1125.jpg", func(c *gin.Context) {
		serve(c, Applesplash24361125jpg, `"40742acee6fbe438d72d18611ca42a57"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-2532-1170.jpg", func(c *gin.Context) {
		serve(c, Applesplash25321170jpg, `"3dcafc134a0e222a82a68c7c33122ee6"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-2688-1242.jpg", func(c *gin.Context) {
		serve(c, Applesplash26881242jpg, `"ec47aa1ebbed694ed9afab0d7634e3bc"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-2732-2048.jpg", func(c *gin.Context) {
		serve(c, Applesplash27322048jpg, `"dd0c1a8a42d8129d374c90bffe792958"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-2778-1284.jpg", func(c *gin.Context) {
		serve(c, Applesplash27781284jpg, `"bfcb1c0dae5324d0ad73e0c17087fe3a"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-640-1136.jpg", func(c *gin.Context) {
		serve(c, Applesplash6401136jpg, `"386ba07e4034553f4ad860b77860550a"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-750-1334.jpg", func(c *gin.Context) {
		serve(c, Applesplash7501334jpg, `"ae495a955f0a982073127eca5d68333d"`, "image/jpeg", false)
	})

	route.GET("/apple-splash-828-1792.jpg", func(c *gin.Context) {
		serve(c, Applesplash8281792jpg, `"43e8d7d25f234464d1b2ba64838a1bd5"`, "image/jpeg", false)
	})

	route.GET("/asset-manifest.json", func(c *gin.Context) {
		serve(c, Assetmanifestjson, `"e43c06fc41c7416bf98648d515414e9e"`, "application/json", false)
	})

	route.GET("/browserconfig.xml", func(c *gin.Context) {
		serve(c, Browserconfigxml, `"4b0f040602a31c7f11127b9b38b9a2b8"`, "application/xml; charset=utf-8", false)
	})

	route.GET("/dlnaicon-120.png", func(c *gin.Context) {
		serve(c, Dlnaicon120png, `"a76aa9754cf37e1dc8c1417d29c68407"`, "image/png", false)
	})

	route.GET("/dlnaicon-48.png", func(c *gin.Context) {
		serve(c, Dlnaicon48png, `"5b71fca5b71e136045268dec0b05c2ae"`, "image/png", false)
	})

	route.GET("/favicon-16x16.png", func(c *gin.Context) {
		serve(c, Favicon16x16png, `"0dc978369733eea404c0b63dea1bb608"`, "image/png", false)
	})

	route.GET("/favicon-32x32.png", func(c *gin.Context) {
		serve(c, Favicon32x32png, `"29b01f9d8c8a3761a3f4a0ebeda17b61"`, "image/png", false)
	})

	route.GET("/favicon.ico", func(c *gin.Context) {
		serve(c, Faviconico, `"4cb01ae514af1fd568ffe907547cb02c"`, "image/vnd.microsoft.icon", false)
	})

	route.GET("/icon.png", func(c *gin.Context) {
		serve(c, Iconpng, `"dd77282ea32d8f0219bc2748ed2ff598"`, "image/png", false)
	})

	route.GET("/index.html", func(c *gin.Context) {
		serve(c, Indexhtml, `"3843e28b39457807401b7f83d44f59ad"`, "text/html; charset=utf-8", false)
	})

	route.GET("/logo.png", func(c *gin.Context) {
		serve(c, Logopng, `"04fe8c6d11bfd6fd6305d3945a032bb4"`, "image/png", false)
	})

	route.GET("/lord-icon-2.0.2.js", func(c *gin.Context) {
		serve(c, Lordicon202js, `"c4f3c8819396edbaab975c9a6c9ed1d4"`, "application/javascript; charset=utf-8", false)
	})

	route.GET("/mstile-150x150.png", func(c *gin.Context) {
		serve(c, Mstile150x150png, `"ed4098cfb4d4b35a0a6a6a5c76cf4760"`, "image/png", false)
	})

	route.GET("/site.webmanifest", func(c *gin.Context) {
		serve(c, Sitewebmanifest, `"ad24e1f16cc23339768f10ed930ccfaf"`, "application/manifest+json", false)
	})

	route.GET("/static/js/main.31a46d59.js", func(c *gin.Context) {
		serve(c, Staticjsmain31a46d59js, `"0ee47d26001eefd7df8d03acf5a5c306"`, "application/javascript; charset=utf-8", true)
	})

	route.GET("/static/js/main.31a46d59.js.LICENSE.txt", func(c *gin.Context) {
		serve(c, Staticjsmain31a46d59jsLICENSEtxt, `"4e6872dfa1774733ba3c6ad9aad122eb"`, "text/plain; charset=utf-8", true)
	})

	route.GET("/static/js/main.31a46d59.js.map", func(c *gin.Context) {
		serve(c, Staticjsmain31a46d59jsmap, `"b885a74ec8b5fa6f95d9dbbbdac612ce"`, "application/json", true)
	})
}
