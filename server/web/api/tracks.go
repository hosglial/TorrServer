package api

import (
	"net/http"

	sets "server/settings"

	"github.com/gin-gonic/gin"
)

// getTracks godoc
//
//	@Summary		Audio and subtitle choice of a series
//	@Description	Tracks the players pick in every episode of the torrent. Track lists come from /ffp/{hash}/{id}.
//
//	@Tags			API
//
//	@Param			hash	path	string	true	"Torrent infohash"
//
//	@Produce		json
//	@Success		200	{object}	sets.Tracks
//	@Router			/tracks/{hash} [get]
func getTracks(c *gin.Context) {
	c.JSON(http.StatusOK, sets.GetTracks(c.Param("hash")))
}

// setTracks godoc
//
//	@Summary		Set the audio and subtitle choice of a series
//	@Description	An empty object resets the choice to the player's defaults.
//
//	@Tags			API
//
//	@Param			hash	path	string		true	"Torrent infohash"
//	@Param			request	body	sets.Tracks	true	"Tracks"
//
//	@Accept			json
//	@Produce		json
//	@Success		200	{object}	sets.Tracks
//	@Router			/tracks/{hash} [post]
func setTracks(c *gin.Context) {
	var t sets.Tracks
	if err := c.ShouldBindJSON(&t); err != nil {
		c.AbortWithError(http.StatusBadRequest, err)
		return
	}
	if err := sets.SetTracks(c.Param("hash"), t); err != nil {
		c.AbortWithError(http.StatusInternalServerError, err)
		return
	}
	c.JSON(http.StatusOK, t)
}
