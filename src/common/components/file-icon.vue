<template>
    <div class="file-icon" :style="{width: size + 'px', height: size + 'px', lineHeight: size + 'px'}">
        <lazy-image :error-src="def" :src="img"/>
    </div>
</template>

<script>
export default {
    name: 'file-icon',
    props: {
        name: {
            type: String,
            default: ''
        },
        size: {
            type: Number,
            default: 36
        }
    },
    data() {
        return {
            def: this.$global.imgApi.suffix.other,
            img: ''
        };
    },
    watch: {
        name() {
            this.match();
        }
    },
    mounted() {
        this.match();
    },
    methods: {
        match() {
            const map = {
                book: '.rtf,.txt,.csv,.epub',
                gif: '.gif',
                png: '.png',
                jpg: '.jpg,.jpeg,.heic,.svg',
                folder: 'folder',
                music: '.wav,.flac,.ape,,alac,.mp3,.aac,.ogg,.opus',
                pdf: '.pdf',
                ppt: '.ppt,.pptx,.pps,.ppsx,.pot,.keynote',
                word: '.doc,.docx,.dot,.dotx,.page',
                excel: '.xls,.xlsx,.xlsm,.numbers',
                ps: '.sketch,.psd,.psb,.ai',
                rar: '.tar,.gz,.bz2,.zip,.rar',
                video: '.avi,.mov,.mp4',
                html: '.html,.htm,.xml'
            };

            let bool = false;
            const suffix = this.name.substr(Math.max(0, this.name.lastIndexOf('.')));
            Object.keys(map).forEach(key => {
                if (!bool && new RegExp(suffix).test(map[key])) {
                    bool = true;
                    this.img = this.$global.imgApi.suffix[key];
                }
            });
        }
    }
};
</script>
<style lang="scss" scoped>
.file-icon {
    display: inline-block;
}
</style>
