let zzzzzzzzzzzzzzaaaaaaacccccccchhhhhhhhhhhhhyyyyyyyy = 0
basic.forever(function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Breve)), music.PlaybackMode.InBackground)
    basic.showLeds(`
        # . . . #
        # # . . #
        # . # . #
        # . . # #
        # . . . #
        `)
    basic.showLeds(`
        # # # . .
        # . . . .
        # # # . .
        # . . . .
        # # # . .
        `)
    basic.showLeds(`
        # # # # .
        # . # # .
        # # # # .
        # . # # .
        # # # # .
        `)
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Breve)), music.PlaybackMode.InBackground)
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Breve)), music.PlaybackMode.InBackground)
    zzzzzzzzzzzzzzaaaaaaacccccccchhhhhhhhhhhhhyyyyyyyy += 1
    zzzzzzzzzzzzzzaaaaaaacccccccchhhhhhhhhhhhhyyyyyyyy += 1
})
