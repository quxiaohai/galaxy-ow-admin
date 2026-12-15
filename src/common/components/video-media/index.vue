<template>
    <div class="media" :playing="playing">
        <lazy-image v-if="videoPoster" :src="videoPoster" />
        <component :is="'template'">
            <video
                playsinline="true"
                :muted="muted"
                :autoplay="autoplay"
                :lang="loop"
                preload="metadata"
                :poster="videoPoster"
            >
                <source :src="src" type="video/mp4" />
            </video>
        </component>
        <button v-if="showPlayIcon" @click="onPosterClick" type="button" class="deferred-poster flex-center">
            <span class="play-button absolute flex-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="32" fill="black" fill-opacity="0.4" />
                    <circle cx="32" cy="32" r="31" stroke="white" stroke-opacity="0.4" stroke-width="2" />
                    <path d="M42.6667 32L26.6667 43.0851L26.6667 20.9148L42.6667 32Z" fill="#D9D9D9" />
                </svg>
            </span>
        </button>
    </div>
</template>
<script>
import base64 from 'lib/str/base64';
import inView from 'common/util/in-view';

export default {
    name: 'media-video',
    components: {},
    props: {
        poster: String,
        autoplay: {
            type: Boolean,
            default: false
        },
        loop: {
            type: Boolean,
            default: false
        },
        muted: {
            type: Boolean,
            default: true
        },
        src: {
            type: String,
            required: true
        },
        preload: {
            type: Boolean,
            default: true
        },
        showPlayIcon: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            playing: false,
            paused: false
        };
    },
    mounted() {
        if (this.autoplay) {
            inView(this.$el, () => {
                if (!this.paused) {
                    this.play();
                }
                return () => {
                    this.pause();
                };
            });
        }
    },
    computed: {
        player() {
            return new Proxy(this.playerTarget(), {
                get: (target, prop) => {
                    return async () => {
                        target = await target;
                        this.playerHandler(target, prop);
                    };
                }
            });
        },
        videoPoster() {
            if (this.poster) {
                return this.poster;
            }
            if (!this.src) return null;
            const sign = 'thumbnailUrl=';
            const key = this.src.indexOf(sign);
            if (key > -1) {
                const array = this.src.split(sign);
                let value = array[1];
                let other = value.indexOf('&');
                if (other > -1) value = value.slice(0, other);
                return base64.decode(value);
            }
            return null;
        }
    },
    methods: {
        onInit() {
            if (!this.playing) {
                this.play();
            }
        },
        onPosterClick(ev) {
            ev.preventDefault();
            ev.stopPropagation();

            if (this.playing) {
                this.paused = true;
                this.pause();
            } else {
                this.paused = false;
                this.play();
            }
        },
        playerTarget() {
            const templateElement = this.$el.querySelector('template');
            if (templateElement) {
                templateElement.replaceWith(templateElement.querySelector('video'));
            }
            this.$el.setAttribute('loaded', '');
            this.$el.classList.remove('loading');

            const player = this.$el.querySelector('video');
            player.addEventListener('play', () => {
                this.playing = true;
            });
            player.addEventListener('pause', () => {
                if (!player.seeking && player.paused) {
                    this.playing = false;
                }
            });
            return player;
        },
        playerHandler(target, prop) {
            target[prop]();
        },
        play() {
            if (!this.playing) {
                this.player.play();
            }
        },
        pause() {
            if (this.playing) {
                this.player.pause();
            }
        }
    }
};
</script>
<style scoped lang="scss">
.media {
    position: relative;

    > .image {
        position: absolute;
        top: 0;
        left: 0;
    }

    video {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    &[playing] {
        > .image {
            display: none;
        }

        .play-button {
            opacity: 0;
        }
    }
}

.deferred-poster {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
    background: none;

    .play-button {
        width: 64px;
        height: 64px;
    }
}

@media screen and (max-width: 799px) {
    .deferred-poster {
        .play-button {
            width: 80px;
            height: 80px;
        }
    }
}
</style>
