export class WaveformVisualizer {
  private ctx: AudioContext | null = null
  private source: MediaStreamAudioSourceNode | null = null
  private analyser: AnalyserNode | null = null
  private rafId = 0

  async start(stream: MediaStream, canvas: HTMLCanvasElement) {
    this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
    this.source = this.ctx.createMediaStreamSource(stream)
    this.analyser = this.ctx.createAnalyser()
    this.analyser.fftSize = 512
    this.source.connect(this.analyser)

    const bufferLength = this.analyser.frequencyBinCount
    const dataArray = new Uint8Array(bufferLength)
    const c = canvas.getContext('2d')!

    const draw = () => {
      this.rafId = requestAnimationFrame(draw)
      this.analyser!.getByteTimeDomainData(dataArray)
      c.clearRect(0, 0, canvas.width, canvas.height)
      c.lineWidth = 2
      c.beginPath()
      const sliceWidth = canvas.width / bufferLength
      let x = 0
      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0
        const y = (v * canvas.height) / 2
        if (i === 0) c.moveTo(x, y)
        else c.lineTo(x, y)
        x += sliceWidth
      }
      c.stroke()
    }
    draw()
  }

  stop() {
    cancelAnimationFrame(this.rafId)
    this.ctx?.close()
    this.ctx = null
    this.source = null
    this.analyser = null
  }
}
