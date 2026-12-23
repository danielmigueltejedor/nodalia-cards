/* Generated from src/cards/camera. Do not edit. */
"use strict";
(() => {
  // src/shared/go2rtc-player.ts
  /*!
   * Nodalia go2rtc player
   * Adapted from go2rtc VideoRTC v1.6.0. Copyright (c) 2022 Alexey Khit.
   * Upstream: https://github.com/AlexxIT/go2rtc/blob/master/www/video-rtc.js
   * License: MIT
   */
  var GO2RTC_RECONNECT_DELAY = 2e3;
  var GO2RTC_STARTUP_ERROR_DELAY = 3e4;
  var GO2RTC_WEBRTC_PROGRESS_TIMEOUT = 1e4;
  var GO2RTC_SOCKET_OPEN_TIMEOUT = 6500;
  var GO2RTC_MAX_MSE_QUEUE_BYTES = 8 * 1024 * 1024;
  var GO2RTC_MODE_TIMEOUTS = {
    webrtc: 4500,
    mse: 6500,
    hls: 6500,
    mjpeg: 4500
  };
  function toWebSocketUrl(rawValue) {
    try {
      const source = String(rawValue || "").trim();
      if (!source) return "";
      const url = new URL(source, window.location.href);
      if (url.protocol === "http:") {
        url.protocol = "ws:";
      } else if (url.protocol === "https:") {
        url.protocol = "wss:";
      }
      return url.protocol === "ws:" || url.protocol === "wss:" ? url.toString() : "";
    } catch (_error) {
      return "";
    }
  }
  var isGo2rtcRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  var go2rtcRecord = (value) => isGo2rtcRecord(value) ? value : {};
  var go2rtcErrorMessage = (error) => String(go2rtcRecord(error).message ?? error ?? "");
  var NodaliaGo2RTCPlayer = class extends HTMLElement {
    constructor() {
      super();
      this._transportGeneration = 0;
      this._playRevision = 0;
      this._displayRevision = 0;
      this._audioTrackRevision = 0;
      this._source = "";
      this._mode = "auto";
      this._muted = true;
      this._controls = false;
      this._video = null;
      this._socket = null;
      this._peer = null;
      this._mediaSource = null;
      this._sourceBuffer = null;
      this._bufferQueue = [];
      this._bufferQueueBytes = 0;
      this._messageHandlers = /* @__PURE__ */ new Map();
      this._binaryHandler = null;
      this._reconnectTimer = 0;
      this._modeTimer = 0;
      this._socketOpenTimer = 0;
      this._modeQueue = [];
      this._activeMode = "";
      this._intentionalClose = false;
      this._autoplayMuted = false;
      this._startupStartedAt = 0;
      this._hasDecodedFrameOnce = false;
      this._playbackStream = null;
      this._audioContext = null;
      this._audioElementSource = null;
      this._audioOutputGain = null;
      this._audioTrackSource = null;
      this._audioTrackStream = null;
      this._audioPrimeOscillator = null;
      this._audioPrimeGain = null;
      this._programmaticMuted = null;
      this._audioTrackListeners = [];
      this._lastAudioState = "";
      this._mseCodecs = "";
      this._posterObjectUrl = "";
      this._displayRecoveryTimer = 0;
      this._displayHealthTimer = 0;
      this._displayRecoveryFrame = 0;
      this._displayFrameCallback = 0;
      this._pendingDisplayRecoveryReason = "";
      this._onDisplayEnvironmentChange = (event) => {
        this._scheduleVideoDisplayRecovery(event?.type || "display-change");
      };
    }
    get video() {
      return this._video;
    }
    configure({ source, mode = "auto", muted = true, controls = false } = {}) {
      const nextSource = toWebSocketUrl(source);
      const nextMode = String(mode || "auto").toLowerCase();
      const changed = nextSource !== this._source || nextMode !== this._mode;
      if (this._muted !== (muted !== false)) this._playRevision++;
      const hasTransport = Boolean(this._socket || this._peer || this._mediaSource);
      this._source = nextSource;
      this._mode = nextMode;
      this._muted = muted !== false;
      this._controls = controls === true;
      this._autoplayMuted = false;
      this._applyVideoOptions();
      if (changed && this.isConnected) {
        if (hasTransport || this._video) {
          this.disconnect();
        }
        this._connect();
      }
    }
    connectedCallback() {
      this._ensureVideo();
      window.addEventListener?.("orientationchange", this._onDisplayEnvironmentChange);
      window.visualViewport?.addEventListener?.("resize", this._onDisplayEnvironmentChange);
      if (typeof document !== "undefined") {
        document.addEventListener?.("fullscreenchange", this._onDisplayEnvironmentChange);
        document.addEventListener?.("webkitfullscreenchange", this._onDisplayEnvironmentChange);
      }
      this._connect();
    }
    disconnectedCallback() {
      window.removeEventListener?.("orientationchange", this._onDisplayEnvironmentChange);
      window.visualViewport?.removeEventListener?.("resize", this._onDisplayEnvironmentChange);
      if (typeof document !== "undefined") {
        document.removeEventListener?.("fullscreenchange", this._onDisplayEnvironmentChange);
        document.removeEventListener?.("webkitfullscreenchange", this._onDisplayEnvironmentChange);
      }
      this.disconnect();
    }
    disconnect() {
      this._transportGeneration++;
      this._playRevision++;
      this._displayRevision++;
      window.clearTimeout(this._reconnectTimer);
      window.clearTimeout(this._modeTimer);
      window.clearTimeout(this._socketOpenTimer);
      window.clearTimeout(this._displayRecoveryTimer);
      window.clearTimeout(this._displayHealthTimer);
      this._reconnectTimer = 0;
      this._modeTimer = 0;
      this._socketOpenTimer = 0;
      this._displayRecoveryTimer = 0;
      this._displayHealthTimer = 0;
      if (this._displayRecoveryFrame && typeof window.cancelAnimationFrame === "function") {
        window.cancelAnimationFrame(this._displayRecoveryFrame);
      }
      this._displayRecoveryFrame = 0;
      if (this._displayFrameCallback && typeof this._video?.cancelVideoFrameCallback === "function") {
        this._video.cancelVideoFrameCallback(this._displayFrameCallback);
      }
      this._displayFrameCallback = 0;
      this._pendingDisplayRecoveryReason = "";
      this._intentionalClose = true;
      this._autoplayMuted = false;
      if (this._socket) {
        this._socket.close();
        this._socket = null;
      }
      if (this._peer) {
        this._peer.close();
        this._peer = null;
      }
      this._clearAudioTrackListeners();
      this._messageHandlers.clear();
      this._binaryHandler = null;
      this._sourceBuffer = null;
      this._bufferQueue = [];
      this._bufferQueueBytes = 0;
      if (this._mediaSource?.readyState === "open") {
        try {
          this._mediaSource.endOfStream();
        } catch (_error) {
        }
      }
      this._mediaSource = null;
      const video = this._video;
      if (video) {
        const objectUrl = video.src;
        video.pause();
        video.removeAttribute("src");
        video.srcObject = null;
        video.load();
        if (objectUrl?.startsWith("blob:")) {
          URL.revokeObjectURL(objectUrl);
        }
      }
      this._releaseAudioOutput();
      this._revokePosterObjectUrl();
      video?.remove?.();
      if (this._video === video) {
        this._video = null;
      }
      this._playbackStream = null;
      this._startupStartedAt = 0;
      this._hasDecodedFrameOnce = false;
    }
    _ensureVideo() {
      if (this._video) {
        return;
      }
      const video = document.createElement("video");
      video.autoplay = true;
      video.playsInline = true;
      video.preload = "auto";
      video.style.display = "block";
      video.style.width = "100%";
      video.style.height = "100%";
      video.style.objectFit = "contain";
      video.addEventListener("loadeddata", () => {
        if (video !== this._video || !this.isConnected) return;
        const mediaStream = video.srcObject;
        if (this._activeMode === "webrtc" && mediaStream instanceof MediaStream && !mediaStream.getVideoTracks().length) {
          return;
        }
        this._markLoaded();
      });
      video.addEventListener("error", () => {
        if (video === this._video && this.isConnected && !this._intentionalClose && (video.currentSrc || video.srcObject)) {
          this._fallback(new Error("go2rtc video decode failed"));
        }
      });
      video.addEventListener("volumechange", () => {
        if (video === this._video && this.isConnected) this._handleVideoVolumeChange();
      });
      video.addEventListener("webkitbeginfullscreen", this._onDisplayEnvironmentChange);
      video.addEventListener("webkitendfullscreen", this._onDisplayEnvironmentChange);
      this._video = video;
      this._applyVideoOptions();
      this.replaceChildren(video);
    }
    _applyVideoOptions() {
      if (!this._video) {
        return;
      }
      this._setVideoMuted(this._muted);
      this._video.controls = this._controls;
      this._syncAudioOutput();
    }
    _scheduleVideoDisplayRecovery(reason = "display-change") {
      if (!this.isConnected || !this._video) {
        return;
      }
      const pendingIsStructural = /orientationchange|fullscreen/i.test(this._pendingDisplayRecoveryReason);
      const nextIsStructural = /orientationchange|fullscreen/i.test(reason);
      if (!pendingIsStructural || nextIsStructural) {
        this._pendingDisplayRecoveryReason = reason;
      }
      window.clearTimeout(this._displayRecoveryTimer);
      this._displayRecoveryTimer = window.setTimeout(() => {
        this._displayRecoveryTimer = 0;
        const pendingReason = this._pendingDisplayRecoveryReason;
        this._pendingDisplayRecoveryReason = "";
        this._recoverVideoDisplay(pendingReason);
      }, 180);
    }
    _recoverVideoDisplay(reason = "display-change") {
      const video = this._video;
      if (!video || !this.isConnected) {
        return false;
      }
      const generation = this._transportGeneration;
      const revision = ++this._displayRevision;
      const previousTransform = video.style?.transform || "";
      const previousWillChange = video.style?.willChange || "";
      if (video.style) {
        video.style.willChange = "transform";
        video.style.transform = previousTransform ? `${previousTransform} translateZ(0)` : "translateZ(0)";
      }
      video.getBoundingClientRect?.();
      const finishRecovery = () => {
        if (video !== this._video || !this.isConnected || generation !== this._transportGeneration || revision !== this._displayRevision) {
          return;
        }
        this._displayRecoveryFrame = 0;
        const shouldReattachWebRtc = this._activeMode === "webrtc" && /orientationchange|fullscreen/i.test(reason) && this._playbackStream && typeof this._playbackStream.getVideoTracks === "function" && this._playbackStream.getVideoTracks().some((track) => track?.readyState !== "ended");
        if (shouldReattachWebRtc) {
          video.srcObject = null;
          video.srcObject = this._playbackStream;
        }
        if (video.style) {
          video.style.transform = previousTransform;
          video.style.willChange = previousWillChange;
        }
        void video.play?.()?.catch(() => {
        });
        this._verifyVideoDisplayRecovery(video);
      };
      if (typeof window.requestAnimationFrame === "function") {
        this._displayRecoveryFrame = window.requestAnimationFrame(finishRecovery);
      } else {
        finishRecovery();
      }
      return true;
    }
    _verifyVideoDisplayRecovery(video) {
      const generation = this._transportGeneration;
      const revision = ++this._displayRevision;
      window.clearTimeout(this._displayHealthTimer);
      if (this._displayFrameCallback && typeof video.cancelVideoFrameCallback === "function") {
        video.cancelVideoFrameCallback(this._displayFrameCallback);
      }
      this._displayFrameCallback = 0;
      let receivedFrame = false;
      if (typeof video.requestVideoFrameCallback === "function") {
        this._displayFrameCallback = video.requestVideoFrameCallback(() => {
          if (video !== this._video || !this.isConnected || generation !== this._transportGeneration || revision !== this._displayRevision) return;
          this._displayFrameCallback = 0;
          receivedFrame = true;
          this._hasDecodedFrameOnce = true;
        });
      }
      this._displayHealthTimer = window.setTimeout(() => {
        if (video !== this._video || !this.isConnected || generation !== this._transportGeneration || revision !== this._displayRevision) {
          return;
        }
        this._displayHealthTimer = 0;
        const hasDecodedFrame = receivedFrame || Number(video.readyState) >= 2 && Number(video.videoWidth) > 0 && Number(video.videoHeight) > 0;
        if (hasDecodedFrame) {
          this._hasDecodedFrameOnce = true;
        }
        if (this._hasDecodedFrameOnce && !hasDecodedFrame && (this._socket || this._peer || this._mediaSource)) {
          this._restartTransportForDisplayRecovery();
        }
      }, 1200);
    }
    _restartTransportForDisplayRecovery() {
      window.clearTimeout(this._reconnectTimer);
      window.clearTimeout(this._modeTimer);
      window.clearTimeout(this._socketOpenTimer);
      this._reconnectTimer = 0;
      this._modeTimer = 0;
      this._socketOpenTimer = 0;
      const socket = this._socket;
      this._socket = null;
      socket?.close?.();
      this._resetModeTransport();
      this._modeQueue = [];
      this._activeMode = "";
      this._intentionalClose = false;
      this._connect();
    }
    _handleVideoVolumeChange() {
      if (!this._video) {
        return;
      }
      const programmatic = this._programmaticMuted === this._video.muted;
      this._programmaticMuted = null;
      if (!programmatic) {
        this._muted = this._video.muted;
        this._autoplayMuted = false;
        if (!this._muted) {
          this._ensureAudioOutput();
          this._resumeAudioOutput();
          this._video.play().catch(() => {
          });
        }
      }
      this._syncAudioOutput();
    }
    _setVideoMuted(muted) {
      if (!this._video || this._video.muted === muted) {
        return;
      }
      this._programmaticMuted = muted;
      this._video.muted = muted;
    }
    primeAudioFromUserGesture() {
      if (this._muted) {
        return false;
      }
      this._ensureVideo();
      this._setVideoMuted(false);
      this._ensureAudioOutput();
      this._resumeAudioOutput();
      this._syncAudioOutput();
      const video = this._video;
      if (!video) return false;
      video.play().catch(() => {
      });
      return true;
    }
    _ensureAudioOutput() {
      if (this._audioContext && this._audioElementSource && this._audioOutputGain) {
        return true;
      }
      const video = this._video;
      if (!video) return false;
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass || typeof AudioContextClass !== "function") {
        return false;
      }
      try {
        const context = new AudioContextClass();
        this._audioContext = context;
        const source = context.createMediaElementSource(video);
        this._audioElementSource = source;
        const outputGain = context.createGain();
        this._audioOutputGain = outputGain;
        source.connect(outputGain);
        outputGain.connect(context.destination);
        const oscillator = context.createOscillator();
        this._audioPrimeOscillator = oscillator;
        const primeGain = context.createGain();
        this._audioPrimeGain = primeGain;
        primeGain.gain.value = 0;
        oscillator.connect(primeGain);
        primeGain.connect(context.destination);
        oscillator.start();
        this._audioContext = context;
        this._audioElementSource = source;
        this._audioOutputGain = outputGain;
        this._audioPrimeOscillator = oscillator;
        this._audioPrimeGain = primeGain;
        this._syncAudioOutput();
        return true;
      } catch (_error) {
        this._releaseAudioOutput();
        return false;
      }
    }
    _resumeAudioOutput() {
      if (!this._audioContext || this._audioContext.state === "running") {
        return;
      }
      this._audioContext.resume?.().catch?.(() => {
      });
    }
    _syncAudioOutput() {
      if (!this._audioOutputGain) {
        return;
      }
      const volume = this._video?.volume;
      const outputVolume = this._audioTrackSource && volume !== void 0 && Number.isFinite(volume) ? volume : 1;
      this._audioOutputGain.gain.value = this._muted ? 0 : outputVolume;
    }
    _disconnectAudioTrackOutput() {
      this._audioTrackSource?.disconnect?.();
      this._audioTrackSource = null;
      this._audioTrackStream = null;
    }
    _connectElementAudioOutput() {
      this._disconnectAudioTrackOutput();
      if (!this._audioElementSource || !this._audioOutputGain) {
        return false;
      }
      try {
        this._audioElementSource.disconnect();
        this._audioElementSource.connect(this._audioOutputGain);
        this._syncAudioOutput();
        return true;
      } catch (_error) {
        return false;
      }
    }
    _routeWebRtcAudioTrack(track) {
      if (!track || !this._audioContext || !this._audioOutputGain) {
        return false;
      }
      try {
        this._disconnectAudioTrackOutput();
        this._audioElementSource?.disconnect?.();
        const stream = new MediaStream([track]);
        const source = this._audioContext.createMediaStreamSource(stream);
        source.connect(this._audioOutputGain);
        this._audioTrackStream = stream;
        this._audioTrackSource = source;
        this._resumeAudioOutput();
        this._syncAudioOutput();
        return true;
      } catch (_error) {
        this._connectElementAudioOutput();
        return false;
      }
    }
    _stopAudioPrime() {
      if (this._audioPrimeOscillator) {
        try {
          this._audioPrimeOscillator.stop();
        } catch (_error) {
        }
        this._audioPrimeOscillator = null;
      }
      this._audioPrimeGain?.disconnect?.();
      this._audioPrimeGain = null;
    }
    _releaseAudioOutput() {
      this._stopAudioPrime();
      this._disconnectAudioTrackOutput();
      this._audioElementSource?.disconnect?.();
      this._audioElementSource = null;
      this._audioOutputGain?.disconnect?.();
      this._audioOutputGain = null;
      this._audioContext?.close?.().catch?.(() => {
      });
      this._audioContext = null;
    }
    _clearAudioTrackListeners() {
      this._audioTrackRevision++;
      this._audioTrackListeners.forEach((removeListener) => removeListener());
      this._audioTrackListeners = [];
      this._lastAudioState = "";
    }
    _emitAudioState(tracks = [], mode = this._activeMode) {
      const audioTracks = tracks.filter((track) => track?.kind === "audio" && track.readyState !== "ended");
      const state = !audioTracks.length ? "missing" : audioTracks.some((track) => !track.muted) ? "available" : "waiting";
      const signature = `${mode}:${state}:${audioTracks.length}`;
      if (signature === this._lastAudioState) {
        return state;
      }
      this._lastAudioState = signature;
      this.dispatchEvent(new CustomEvent("nodalia-go2rtc-audio-state", {
        bubbles: true,
        composed: true,
        detail: { mode, state, tracks: audioTracks.length, codecs: this._mseCodecs }
      }));
      if (!this._muted && state === "missing") {
        console.warn(`[nodalia-go2rtc-player] ${mode} stream has no compatible audio track`);
      }
      return state;
    }
    _watchAudioTracks(tracks) {
      this._clearAudioTrackListeners();
      const revision = this._audioTrackRevision;
      const generation = this._transportGeneration;
      tracks.filter((track) => track?.kind === "audio").forEach((track) => {
        const update = () => {
          if (this.isConnected && revision === this._audioTrackRevision && generation === this._transportGeneration) this._emitAudioState(tracks, "webrtc");
        };
        track.addEventListener?.("mute", update);
        track.addEventListener?.("unmute", update);
        track.addEventListener?.("ended", update);
        this._audioTrackListeners.push(() => {
          track.removeEventListener?.("mute", update);
          track.removeEventListener?.("unmute", update);
          track.removeEventListener?.("ended", update);
        });
      });
      this._emitAudioState(tracks, "webrtc");
    }
    _revokePosterObjectUrl() {
      if (!this._posterObjectUrl) {
        return;
      }
      if (this._video?.getAttribute?.("poster") === this._posterObjectUrl) {
        this._video.removeAttribute("poster");
      }
      URL.revokeObjectURL(this._posterObjectUrl);
      this._posterObjectUrl = "";
    }
    _availableModes() {
      const requested = this._mode === "auto-mse" ? ["mse", "webrtc", "hls", "mjpeg"] : this._mode === "auto" ? ["webrtc", "mse", "hls", "mjpeg"] : [this._mode];
      return requested.filter((mode) => {
        if (mode === "webrtc") {
          return "RTCPeerConnection" in window;
        }
        if (mode === "mse") {
          return "MediaSource" in window || "ManagedMediaSource" in window;
        }
        if (mode === "hls") {
          return Boolean(this._video?.canPlayType("application/vnd.apple.mpegurl"));
        }
        return mode === "mjpeg";
      });
    }
    _connect() {
      if (!this.isConnected || !this._source || this._socket || this._peer) {
        return;
      }
      this._ensureVideo();
      this._intentionalClose = false;
      if (!this._startupStartedAt) {
        this._startupStartedAt = Date.now();
      }
      this._emitState("connecting");
      this._modeQueue = this._availableModes();
      this._activeMode = "";
      if (!this._modeQueue.length) {
        this._reportError(new Error("No supported go2rtc playback mode"));
        return;
      }
      let socket;
      try {
        socket = new WebSocket(this._source);
      } catch (error) {
        this._retryOrReport(error);
        return;
      }
      socket.binaryType = "arraybuffer";
      socket.addEventListener("open", () => {
        if (socket !== this._socket) {
          return;
        }
        window.clearTimeout(this._socketOpenTimer);
        this._socketOpenTimer = 0;
        this._startNextMode();
      });
      socket.addEventListener("message", (event) => {
        if (socket !== this._socket) {
          return;
        }
        if (typeof event.data === "string") {
          let message;
          try {
            message = JSON.parse(event.data);
          } catch (_error) {
            return;
          }
          const record = go2rtcRecord(message);
          if (typeof record.type !== "string") return;
          const decoded = { type: record.type, ...record.value === void 0 ? {} : { value: record.value } };
          this._messageHandlers.forEach((handler) => handler(decoded));
        } else {
          if (event.data instanceof ArrayBuffer) this._binaryHandler?.(event.data);
        }
      });
      socket.addEventListener("close", () => {
        if (socket !== this._socket) {
          return;
        }
        window.clearTimeout(this._socketOpenTimer);
        this._socketOpenTimer = 0;
        this._socket = null;
        if (this._intentionalClose || !this.isConnected) {
          return;
        }
        if (this._peer?.connectionState === "connected") {
          return;
        }
        this._retryOrReport(new Error("go2rtc websocket closed"));
      });
      socket.addEventListener("error", () => {
        if (socket === this._socket) {
          this._emitState("retrying", "go2rtc websocket failed");
        }
      });
      this._socket = socket;
      this._socketOpenTimer = window.setTimeout(() => {
        this._socketOpenTimer = 0;
        if (socket !== this._socket || socket.readyState === WebSocket.OPEN) {
          return;
        }
        this._socket = null;
        socket.close();
        this._retryOrReport(new Error("go2rtc websocket open timed out"));
      }, GO2RTC_SOCKET_OPEN_TIMEOUT);
    }
    _scheduleReconnect() {
      if (this._reconnectTimer || !this.isConnected) {
        return;
      }
      this._reconnectTimer = window.setTimeout(() => {
        this._reconnectTimer = 0;
        this._connect();
      }, GO2RTC_RECONNECT_DELAY);
    }
    _send(message) {
      if (this._socket?.readyState === WebSocket.OPEN) {
        this._socket.send(JSON.stringify(message));
      }
    }
    _startNextMode() {
      const mode = this._modeQueue.shift();
      if (!mode) {
        this._reportError(new Error("go2rtc exhausted all playback modes"));
        return;
      }
      this._activeMode = mode;
      this._armModeTimeout(mode);
      this._messageHandlers.clear();
      this._binaryHandler = null;
      if (mode === "webrtc") {
        this._startWebRtc();
      } else if (mode === "mse") {
        this._startMse();
      } else if (mode === "hls") {
        this._startHls();
      } else {
        this._startMjpeg();
      }
    }
    _armModeTimeout(mode = this._activeMode, delay = GO2RTC_MODE_TIMEOUTS[mode] || 6500) {
      window.clearTimeout(this._modeTimer);
      this._modeTimer = window.setTimeout(() => {
        this._modeTimer = 0;
        this._fallback(new Error(`go2rtc ${mode} timed out`));
      }, delay);
    }
    _fallback(error) {
      window.clearTimeout(this._modeTimer);
      window.clearTimeout(this._socketOpenTimer);
      this._modeTimer = 0;
      this._socketOpenTimer = 0;
      this._resetModeTransport();
      if (this._modeQueue.length && this._socket?.readyState === WebSocket.OPEN) {
        this._startNextMode();
        return;
      }
      const socket = this._socket;
      this._socket = null;
      socket?.close();
      this._retryOrReport(error);
    }
    _retryOrReport(error) {
      this._resetModeTransport();
      const elapsed = Date.now() - (this._startupStartedAt || Date.now());
      if (elapsed >= GO2RTC_STARTUP_ERROR_DELAY) {
        this._reportError(error);
        return;
      }
      this._emitState("retrying", go2rtcErrorMessage(error) || "go2rtc retrying");
      this._scheduleReconnect();
    }
    _emitState(state, message = "") {
      this.dispatchEvent(new CustomEvent("nodalia-go2rtc-state", {
        bubbles: true,
        composed: true,
        detail: { state, message }
      }));
    }
    _reportError(error) {
      window.clearTimeout(this._modeTimer);
      window.clearTimeout(this._socketOpenTimer);
      this._modeTimer = 0;
      this._socketOpenTimer = 0;
      this.dispatchEvent(new CustomEvent("nodalia-go2rtc-error", {
        bubbles: true,
        composed: true,
        detail: { message: go2rtcErrorMessage(error) || "go2rtc error" }
      }));
    }
    _resetModeTransport() {
      this._transportGeneration++;
      this._playRevision++;
      this._displayRevision++;
      if (this._peer) {
        this._peer.close();
        this._peer = null;
      }
      this._clearAudioTrackListeners();
      this._sourceBuffer = null;
      this._bufferQueue = [];
      this._bufferQueueBytes = 0;
      if (this._mediaSource?.readyState === "open") {
        try {
          this._mediaSource.endOfStream();
        } catch (_error) {
        }
      }
      this._mediaSource = null;
      if (this._video) {
        const objectUrl = this._video.src;
        this._video.pause();
        this._video.removeAttribute("src");
        this._video.srcObject = null;
        this._video.load();
        if (objectUrl?.startsWith("blob:")) {
          URL.revokeObjectURL(objectUrl);
        }
      }
      this._connectElementAudioOutput();
      this._stopAudioPrime();
      this._revokePosterObjectUrl();
      this._playbackStream = null;
    }
    async _play() {
      const video = this._video;
      if (!video || !this.isConnected) return false;
      const generation = this._transportGeneration;
      const revision = ++this._playRevision;
      const current = () => video === this._video && this.isConnected && generation === this._transportGeneration && revision === this._playRevision;
      this._setVideoMuted(this._muted);
      this._resumeAudioOutput();
      this._syncAudioOutput();
      try {
        await video.play();
        if (!current()) return false;
        this._autoplayMuted = false;
        return true;
      } catch (_error) {
        if (!current()) return false;
        if (!this._muted) {
          this._setVideoMuted(true);
          try {
            await video.play();
            if (!current()) return false;
            this._autoplayMuted = true;
            if (this._audioContext) {
              this._resumeAudioOutput();
              this._setVideoMuted(false);
              this._syncAudioOutput();
              try {
                await video.play();
                if (!current()) return false;
                this._autoplayMuted = video.muted;
              } catch (_audioError) {
                if (!current()) return false;
                this._setVideoMuted(true);
                this._autoplayMuted = true;
              }
            }
            return true;
          } catch (_secondError) {
          }
        }
        return false;
      }
    }
    _markLoaded() {
      window.clearTimeout(this._modeTimer);
      this._modeTimer = 0;
      this._hasDecodedFrameOnce = true;
      this._startupStartedAt = 0;
      this._emitState("loaded");
      this.dispatchEvent(new CustomEvent("nodalia-go2rtc-loaded", { bubbles: true, composed: true }));
    }
    _activeWebRtcTracks(peer) {
      if (!peer?.getTransceivers) {
        return [];
      }
      return peer.getTransceivers().filter((transceiver) => ["recvonly", "sendrecv"].includes(transceiver.currentDirection ?? "")).map((transceiver) => transceiver.receiver?.track).filter((track) => track && track.readyState !== "ended");
    }
    _attachConnectedWebRtcStream(peer) {
      if (peer !== this._peer || !this._video) {
        return false;
      }
      const tracks = this._activeWebRtcTracks(peer);
      if (!tracks.some((track) => track.kind === "video")) {
        return false;
      }
      this._stopAudioPrime();
      const audioTrack = tracks.find((track) => track.kind === "audio");
      const audioRouted = this._routeWebRtcAudioTrack(audioTrack);
      const mediaStream = new MediaStream(audioRouted ? tracks.filter((track) => track.kind !== "audio") : tracks);
      this._playbackStream = mediaStream;
      this._video.srcObject = mediaStream;
      this._watchAudioTracks(tracks);
      void this._play();
      return true;
    }
    _startWebRtc() {
      const peer = new RTCPeerConnection({
        bundlePolicy: "max-bundle",
        iceServers: [
          { urls: ["stun:stun.cloudflare.com:3478", "stun:stun.l.google.com:19302"] }
        ],
        ...{ sdpSemantics: "unified-plan" }
      });
      peer.addEventListener("track", () => {
        if (peer === this._peer && peer.connectionState === "connected") {
          this._attachConnectedWebRtcStream(peer);
        }
      });
      peer.addEventListener("icecandidate", (event) => {
        if (peer !== this._peer || !this.isConnected) return;
        const candidate = event.candidate?.toJSON?.().candidate || "";
        this._send({ type: "webrtc/candidate", value: candidate });
      });
      peer.addEventListener("connectionstatechange", () => {
        if (peer !== this._peer) {
          return;
        }
        if (peer.connectionState === "connected") {
          this._attachConnectedWebRtcStream(peer);
          this._armModeTimeout("webrtc", GO2RTC_WEBRTC_PROGRESS_TIMEOUT);
        } else if (peer.connectionState === "connecting") {
          this._armModeTimeout("webrtc", GO2RTC_WEBRTC_PROGRESS_TIMEOUT);
        } else if (peer.connectionState === "failed" || peer.connectionState === "disconnected") {
          this._fallback(new Error(`go2rtc WebRTC ${peer.connectionState}`));
        }
      });
      this._messageHandlers.set("webrtc", (message) => {
        if (peer !== this._peer || !this.isConnected) return;
        if (message.type === "webrtc/candidate" && message.value) {
          peer.addIceCandidate({ candidate: String(message.value), sdpMid: "0" }).catch(() => {
          });
        } else if (message.type === "webrtc/answer") {
          this._armModeTimeout("webrtc", GO2RTC_WEBRTC_PROGRESS_TIMEOUT);
          peer.setRemoteDescription({ type: "answer", sdp: String(message.value ?? "") }).catch((error) => {
            if (peer === this._peer) {
              this._fallback(error);
            }
          });
        } else if (message.type === "error" && String(message.value || "").includes("webrtc/offer")) {
          this._fallback(new Error(String(message.value)));
        }
      });
      this._peer = peer;
      peer.addTransceiver("video", { direction: "recvonly" });
      peer.addTransceiver("audio", { direction: "recvonly" });
      peer.createOffer().then((offer) => peer === this._peer && this.isConnected ? peer.setLocalDescription(offer).then(() => offer) : void 0).then((offer) => {
        if (offer && peer === this._peer && this.isConnected) {
          this._send({ type: "webrtc/offer", value: offer.sdp });
        }
      }).catch((error) => {
        if (peer === this._peer) {
          this._fallback(error);
        }
      });
    }
    _supportedCodecs(isSupported) {
      const codecs = [
        "avc1.640029",
        "avc1.64002A",
        "avc1.640033",
        "hvc1.1.6.L153.B0",
        "mp4a.40.2",
        "mp4a.40.5",
        "flac",
        "opus"
      ];
      const agent = String(window.navigator?.userAgent || "");
      const versionMatch = /Version\/(\d+)/.exec(agent);
      const safari = versionMatch !== null && agent.indexOf("Safari", versionMatch.index + versionMatch[0].length) >= 0;
      if (safari && versionMatch) {
        const version = Number(versionMatch[1]);
        const firstUnsupported = version < 13 ? "mp4a.40.2" : version < 14 ? "flac" : "opus";
        codecs.splice(codecs.indexOf(firstUnsupported));
      }
      return codecs.filter((codec) => isSupported(`video/mp4; codecs="${codec}"`)).join();
    }
    _startMse() {
      const video = this._video;
      if (!video) return;
      const MediaSourceClass = window.ManagedMediaSource || window.MediaSource;
      const mediaSource = new MediaSourceClass();
      this._mediaSource = mediaSource;
      this._mseCodecs = "";
      this._connectElementAudioOutput();
      mediaSource.addEventListener("sourceopen", () => {
        if (mediaSource === this._mediaSource) {
          this._send({ type: "mse", value: this._supportedCodecs(MediaSourceClass.isTypeSupported) });
        }
      }, { once: true });
      if (window.ManagedMediaSource) {
        this._stopAudioPrime();
        this._playbackStream = null;
        video.disableRemotePlayback = true;
        video.srcObject = mediaSource;
      } else {
        this._stopAudioPrime();
        this._playbackStream = null;
        video.srcObject = null;
        video.src = URL.createObjectURL(mediaSource);
      }
      void this._play();
      this._messageHandlers.set("mse", (message) => {
        if (mediaSource !== this._mediaSource) {
          return;
        }
        if (message.type === "error" && String(message.value || "").startsWith("mse")) {
          this._fallback(new Error(String(message.value)));
          return;
        }
        if (message.type !== "mse") {
          return;
        }
        try {
          this._mseCodecs = String(message.value || "");
          const hasAudio = /(?:mp4a|opus|flac|pcma|pcmu)/i.test(this._mseCodecs);
          this._emitAudioState(hasAudio ? [{ kind: "audio", muted: false }] : [], "mse");
          const sourceBuffer = mediaSource.addSourceBuffer(String(message.value ?? ""));
          sourceBuffer.mode = "segments";
          sourceBuffer.addEventListener("updateend", () => {
            if (sourceBuffer === this._sourceBuffer && mediaSource === this._mediaSource) this._flushMseQueue();
          });
          this._sourceBuffer = sourceBuffer;
          this._binaryHandler = (data) => {
            if (mediaSource !== this._mediaSource) {
              return;
            }
            const byteLength = Number(data?.byteLength) || 0;
            if (this._bufferQueueBytes + byteLength > GO2RTC_MAX_MSE_QUEUE_BYTES) {
              this._fallback(new Error("go2rtc MSE buffer queue exceeded its safety limit"));
              return;
            }
            this._bufferQueue.push(data);
            this._bufferQueueBytes += byteLength;
            this._flushMseQueue();
          };
        } catch (error) {
          this._fallback(error);
        }
      });
    }
    _flushMseQueue() {
      const sourceBuffer = this._sourceBuffer;
      if (!sourceBuffer || sourceBuffer.updating) {
        return;
      }
      try {
        if (sourceBuffer.buffered.length) {
          const end = sourceBuffer.buffered.end(sourceBuffer.buffered.length - 1);
          const trimBefore = end - 10;
          if (this._video && this._video.currentTime < end - 5) {
            this._video.currentTime = end - 1;
          }
          const start = sourceBuffer.buffered.start(0);
          if (trimBefore > start && (!this._bufferQueue.length || end - start > 30)) {
            sourceBuffer.remove(start, trimBefore);
            return;
          }
        }
        if (this._bufferQueue.length) {
          const data = this._bufferQueue.shift();
          if (!data) return;
          this._bufferQueueBytes = Math.max(0, this._bufferQueueBytes - (Number(data?.byteLength) || 0));
          sourceBuffer.appendBuffer(data);
        }
      } catch (error) {
        this._fallback(error);
      }
    }
    _startHls() {
      const video = this._video;
      const generation = this._transportGeneration;
      if (!video) return;
      this._messageHandlers.set("hls", (message) => {
        if (video !== this._video || generation !== this._transportGeneration || !this.isConnected) return;
        if (message.type === "error" && String(message.value || "").startsWith("hls")) {
          this._fallback(new Error(String(message.value)));
          return;
        }
        if (message.type !== "hls") {
          return;
        }
        try {
          const sourceUrl = new URL(this._source);
          sourceUrl.protocol = sourceUrl.protocol === "wss:" ? "https:" : "http:";
          sourceUrl.pathname = `${sourceUrl.pathname.replace(/\/ws$/, "")}/hls/`;
          sourceUrl.search = "";
          const playlist = String(message.value || "").replaceAll("hls/", sourceUrl.toString());
          const encoded = typeof TextEncoder === "function" ? window.btoa(Array.from(new TextEncoder().encode(playlist), (byte) => String.fromCharCode(byte)).join("")) : window.btoa(playlist);
          this._stopAudioPrime();
          this._connectElementAudioOutput();
          this._playbackStream = null;
          video.srcObject = null;
          video.src = `data:application/vnd.apple.mpegurl;base64,${encoded}`;
          void this._play();
        } catch (error) {
          this._fallback(error);
        }
      });
      this._send({ type: "hls", value: this._supportedCodecs((type) => video.canPlayType(type)) });
    }
    _startMjpeg() {
      const video = this._video;
      const generation = this._transportGeneration;
      if (!video) return;
      let loaded = false;
      video.controls = false;
      this._binaryHandler = (data) => {
        if (video !== this._video || generation !== this._transportGeneration || !this.isConnected) return;
        this._revokePosterObjectUrl();
        this._posterObjectUrl = URL.createObjectURL(new Blob([data], { type: "image/jpeg" }));
        video.poster = this._posterObjectUrl;
        if (!loaded) {
          loaded = true;
          this._stopAudioPrime();
          this._playbackStream = null;
          this._markLoaded();
        }
      };
      this._send({ type: "mjpeg" });
    }
  };
  var GO2RTC_PLAYER_TAG = "nodalia-go2rtc-player";
  if (!customElements.get(GO2RTC_PLAYER_TAG)) {
    customElements.define(GO2RTC_PLAYER_TAG, NodaliaGo2RTCPlayer);
  }

  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.5";

  // src/cards/camera/camera-constants.ts
  var CARD_TAG = "nodalia-camera-card";
  var EDITOR_TAG = "nodalia-camera-card-editor";
  var CAMERA_LAYOUT = "mosaic";
  var CAMERA_PRESENTATION = "feed";
  var MAX_CAMERAS = 4;
  var MAX_FAILED_IMAGE_URLS = 32;
  var STREAM_PROVIDERS = /* @__PURE__ */ new Set(["home_assistant", "frigate_go2rtc", "go2rtc", "iframe"]);
  var STREAM_MODES = /* @__PURE__ */ new Set(["auto", "webrtc", "mse", "hls", "mjpeg"]);
  var TAP_ACTIONS = /* @__PURE__ */ new Set(["auto", "more-info", "none", "navigate", "url", "service", "toggle"]);
  var HOLD_ACTIONS = /* @__PURE__ */ new Set(["auto", "more-info", "none", "navigate", "url", "service", "toggle"]);

  // src/shared/config-values.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/camera/camera-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var getByPath = utils.getByPath.bind(utils);
  var clamp = utils.clamp.bind(utils);
  var escapeHtml = utils.escapeHtml.bind(utils);
  var buildGo2rtcViewerUrl = (baseUrl, streamName, mode) => window.NodaliaCameraStreamModel?.buildGo2rtcViewerUrl?.(baseUrl, streamName, mode) ?? "";
  var sanitizeIframeUrl = (rawValue) => window.NodaliaCameraStreamModel?.sanitizeIframeUrl?.(rawValue) ?? "";
  var buildGo2rtcWebSocketEndpoint = (baseUrl, streamName) => window.NodaliaCameraStreamModel?.buildGo2rtcWebSocketEndpoint?.(baseUrl, streamName) ?? "";
  var buildFrigateGo2rtcPath = (clientId, streamName) => window.NodaliaCameraStreamModel?.buildFrigateGo2rtcPath?.(clientId, streamName) ?? "";
  var isMixedContentUrl = (rawValue, pageLocation) => window.NodaliaCameraStreamModel?.isMixedContentUrl?.(rawValue, pageLocation) ?? false;

  // src/cards/camera/camera-clips.ts
  var CAMERA_DETECTOR_EVENT_TYPES = [
    "motion",
    "person",
    "vehicle",
    "animal",
    "package",
    "doorbell",
    "custom"
  ];
  var EVENT_TYPE_SET = new Set(CAMERA_DETECTOR_EVENT_TYPES);
  var DEFAULT_EVENT_RECORDING = {
    enabled: false,
    auto_record: true,
    duration: 20,
    lookback: 4,
    cooldown: 30,
    max_clips: 24,
    storage_path: "/media/nodalia_clips",
    media_source_dir: "media-source://media_source/local/nodalia_clips"
  };
  var EVENT_TYPE_META = {
    motion: { type: "motion", icon: "mdi:motion-sensor", color: "#34d399", fallbackLabel: "Motion" },
    person: { type: "person", icon: "mdi:walk", color: "#60a5fa", fallbackLabel: "Person" },
    vehicle: { type: "vehicle", icon: "mdi:car", color: "#f59e0b", fallbackLabel: "Vehicle" },
    animal: { type: "animal", icon: "mdi:paw", color: "#a78bfa", fallbackLabel: "Animal" },
    package: { type: "package", icon: "mdi:package-variant-closed", color: "#fb7185", fallbackLabel: "Package" },
    doorbell: { type: "doorbell", icon: "mdi:doorbell-video", color: "#22d3ee", fallbackLabel: "Doorbell" },
    custom: { type: "custom", icon: "mdi:bell-ring-outline", color: "#94a3b8", fallbackLabel: "Event" }
  };
  function getCameraEventTypeMeta(eventType) {
    const key = String(eventType || "").trim().toLowerCase();
    if (EVENT_TYPE_SET.has(key)) {
      return EVENT_TYPE_META[key];
    }
    return EVENT_TYPE_META.motion;
  }
  function hasUnsafePathChars(raw) {
    if (raw.includes("..") || raw.includes("\\")) return true;
    for (let i = 0; i < raw.length; i += 1) {
      const code = raw.charCodeAt(i);
      if (code < 32 || code === 127) return true;
    }
    return false;
  }
  function sanitizeStoragePath(value) {
    const raw = String(value ?? "").trim();
    if (!raw) return DEFAULT_EVENT_RECORDING.storage_path;
    if (hasUnsafePathChars(raw)) {
      return DEFAULT_EVENT_RECORDING.storage_path;
    }
    const cleaned = raw.replace(/\/+$/, "");
    return cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
  }
  function sanitizeMediaSourceDir(value) {
    const raw = String(value ?? "").trim();
    if (!raw) return DEFAULT_EVENT_RECORDING.media_source_dir;
    if (hasUnsafePathChars(raw)) {
      return DEFAULT_EVENT_RECORDING.media_source_dir;
    }
    if (!raw.startsWith("media-source://")) {
      return DEFAULT_EVENT_RECORDING.media_source_dir;
    }
    return raw.replace(/\/+$/, "");
  }
  function normalizeEventRecording(rawValue) {
    const raw = isObject(rawValue) ? rawValue : {};
    const num = (value, fallback, min, max) => {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? Math.round(clamp(parsed, min, max)) : fallback;
    };
    return {
      enabled: raw.enabled === true,
      auto_record: raw.auto_record !== false,
      duration: num(raw.duration, DEFAULT_EVENT_RECORDING.duration, 5, 120),
      lookback: num(raw.lookback, DEFAULT_EVENT_RECORDING.lookback, 0, 30),
      cooldown: num(raw.cooldown, DEFAULT_EVENT_RECORDING.cooldown, 5, 300),
      max_clips: num(raw.max_clips, DEFAULT_EVENT_RECORDING.max_clips, 4, 100),
      storage_path: sanitizeStoragePath(raw.storage_path),
      media_source_dir: sanitizeMediaSourceDir(raw.media_source_dir)
    };
  }
  function normalizeCameraDetectors(rawList, cameraIds) {
    if (!Array.isArray(rawList)) return [];
    const defaultCamera = cameraIds[0] || "";
    const validCameras = new Set(cameraIds);
    const result = [];
    for (const item of rawList) {
      if (!isObject(item)) continue;
      const entity = String(item.entity ?? "").trim();
      const rawCamera = String(item.camera ?? "").trim() || defaultCamera;
      const camera = validCameras.size && !validCameras.has(rawCamera) ? defaultCamera : rawCamera;
      const rawType = String(item.event_type ?? "motion").trim().toLowerCase();
      const event_type = EVENT_TYPE_SET.has(rawType) ? rawType : "motion";
      const label = String(item.label ?? "").trim();
      result.push({ camera, entity, event_type, label });
    }
    return result;
  }
  function compactCameraDetectors(detectors) {
    if (!Array.isArray(detectors)) return [];
    return detectors.filter((item) => isObject(item)).map((item) => ({
      camera: String(item.camera ?? "").trim(),
      entity: String(item.entity ?? "").trim(),
      event_type: EVENT_TYPE_SET.has(String(item.event_type ?? "").trim().toLowerCase()) ? String(item.event_type).trim().toLowerCase() : "motion",
      label: String(item.label ?? "").trim()
    })).filter((item) => Boolean(item.entity));
  }
  var ACTIVE_DETECTOR_STATES = /* @__PURE__ */ new Set([
    "on",
    "detected",
    "true",
    "open",
    "ringing",
    "motion",
    "occupied",
    "active",
    "yes",
    "triggered"
  ]);
  var INACTIVE_DETECTOR_STATES = /* @__PURE__ */ new Set([
    "",
    "off",
    "clear",
    "false",
    "closed",
    "idle",
    "unavailable",
    "unknown",
    "none",
    "no",
    "0"
  ]);
  function isDetectorStateActive(stateObj) {
    if (!stateObj) return false;
    const raw = String(stateObj.state ?? "").trim().toLowerCase();
    if (INACTIVE_DETECTOR_STATES.has(raw)) return false;
    if (ACTIVE_DETECTOR_STATES.has(raw)) return true;
    const numeric = Number(raw);
    if (Number.isFinite(numeric)) {
      return numeric > 0;
    }
    return false;
  }
  function cameraEntitySlug(cameraEntityId) {
    const base = String(cameraEntityId || "camera").trim().replace(/^camera\./i, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
    return base || "camera";
  }
  function pad2(n) {
    return String(Math.floor(Math.max(0, n))).padStart(2, "0");
  }
  function formatClipTimestampToken(tsMs) {
    const date = new Date(tsMs);
    return `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}-${pad2(date.getHours())}${pad2(date.getMinutes())}${pad2(date.getSeconds())}`;
  }
  function buildClipRecordTarget(cameraEntityId, eventType, recording, tsMs = Date.now()) {
    const slug = cameraEntitySlug(cameraEntityId);
    const stamp = formatClipTimestampToken(tsMs);
    const basename = `${slug}_${stamp}_${eventType}.mp4`;
    const storagePath = sanitizeStoragePath(recording.storage_path);
    const mediaSourceDir = sanitizeMediaSourceDir(recording.media_source_dir);
    return {
      basename,
      filename: `${storagePath}/${basename}`,
      mediaContentId: `${mediaSourceDir}/${basename}`
    };
  }
  function inferEventTypeFromText(text) {
    const key = String(text || "").toLowerCase();
    if (/\b(person|persona|human|face|people)\b/.test(key)) return "person";
    if (/\b(vehicle|car|coche|auto|truck|bus|bike|motorcycle)\b/.test(key)) return "vehicle";
    if (/\b(animal|pet|dog|cat|mascota|perro|gato)\b/.test(key)) return "animal";
    if (/\b(package|paquete|parcel|delivery)\b/.test(key)) return "package";
    if (/\b(doorbell|timbre|ring|chime)\b/.test(key)) return "doorbell";
    if (/\b(motion|movimiento|pir|movement)\b/.test(key)) return "motion";
    return "custom";
  }
  function parseClipFilename(filename, fallbackCamera) {
    const cleanName = String(filename || "").split("/").pop() || "";
    const match = cleanName.match(/^([a-z0-9_]+)_(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})_([a-z]+)\.(?:mp4|webm|mov)$/i);
    if (match) {
      const [, slug, y, m, d, hh, mm, ss, rawType] = match;
      const timestampMs = new Date(
        Number(y),
        Number(m) - 1,
        Number(d),
        Number(hh),
        Number(mm),
        Number(ss)
      ).getTime();
      const typeKey = String(rawType || "").toLowerCase();
      const eventType = EVENT_TYPE_SET.has(typeKey) ? typeKey : inferEventTypeFromText(cleanName);
      return {
        cameraSlug: String(slug || "").toLowerCase(),
        timestampMs: Number.isFinite(timestampMs) ? timestampMs : null,
        eventType
      };
    }
    return {
      cameraSlug: cameraEntitySlug(fallbackCamera),
      timestampMs: null,
      eventType: inferEventTypeFromText(cleanName)
    };
  }
  var STORAGE_KEY = "nodalia_camera_clips_v1";
  function loadLocalCameraClips(cameraEntityId) {
    try {
      if (typeof window === "undefined" || !window.localStorage) return [];
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!isObject(parsed)) return [];
      const list = parsed[cameraEntityId];
      if (!Array.isArray(list)) return [];
      return list.filter((item) => isObject(item)).map((item) => ({
        id: String(item.id || ""),
        camera: String(item.camera || cameraEntityId),
        detectorEntity: String(item.detectorEntity || ""),
        eventType: getCameraEventTypeMeta(item.eventType).type,
        label: String(item.label || ""),
        timestampMs: Number(item.timestampMs) || 0,
        durationSec: Number(item.durationSec) || DEFAULT_EVENT_RECORDING.duration,
        filename: String(item.filename || ""),
        mediaContentId: String(item.mediaContentId || ""),
        thumbnailUrl: String(item.thumbnailUrl || ""),
        source: item.source === "media_source" ? "media_source" : "recorded"
      })).filter((clip) => Boolean(clip.id) && clip.timestampMs > 0);
    } catch (_error) {
      return [];
    }
  }
  function saveLocalCameraClip(clip, maxClips = DEFAULT_EVENT_RECORDING.max_clips) {
    try {
      if (typeof window === "undefined" || !window.localStorage) return [clip];
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw && isObject(JSON.parse(raw)) ? JSON.parse(raw) : {};
      const existing = loadLocalCameraClips(clip.camera);
      const merged = mergeCameraClips([clip], existing, maxClips);
      parsed[clip.camera] = merged;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      return merged;
    } catch (_error) {
      return [clip];
    }
  }
  function mergeCameraClips(primary, secondary, maxClips = DEFAULT_EVENT_RECORDING.max_clips) {
    const byKey = /* @__PURE__ */ new Map();
    for (const clip of [...primary, ...secondary]) {
      if (!clip || !clip.id) continue;
      const dedupeKey = clip.mediaContentId || clip.id;
      const existing = byKey.get(dedupeKey);
      if (!existing) {
        byKey.set(dedupeKey, clip);
      } else {
        byKey.set(dedupeKey, {
          ...existing,
          thumbnailUrl: existing.thumbnailUrl || clip.thumbnailUrl,
          label: existing.label || clip.label,
          detectorEntity: existing.detectorEntity || clip.detectorEntity,
          durationSec: existing.durationSec || clip.durationSec
        });
      }
    }
    return Array.from(byKey.values()).sort((a, b) => a.timestampMs - b.timestampMs).slice(-Math.max(4, maxClips));
  }
  async function browseCameraClipsFromHass(hass, cameraEntityId, recording) {
    if (typeof hass?.callWS !== "function") return [];
    const mediaSourceDir = sanitizeMediaSourceDir(recording.media_source_dir);
    const slug = cameraEntitySlug(cameraEntityId);
    try {
      const response = await hass.callWS({
        type: "media_source/browse_media",
        media_content_id: mediaSourceDir
      });
      if (!isObject(response) || !Array.isArray(response.children)) {
        return [];
      }
      const clips = [];
      for (const child of response.children) {
        if (!isObject(child)) continue;
        const mediaContentId = String(child.media_content_id || "").trim();
        const title = String(child.title || mediaContentId.split("/").pop() || "").trim();
        if (!mediaContentId || !/\.(mp4|webm|mov)$/i.test(title || mediaContentId)) continue;
        const parsed = parseClipFilename(title || mediaContentId, cameraEntityId);
        if (parsed.cameraSlug && parsed.cameraSlug !== slug && title.includes("_")) {
          continue;
        }
        clips.push({
          id: mediaContentId,
          camera: cameraEntityId,
          detectorEntity: "",
          eventType: parsed.eventType,
          label: "",
          timestampMs: parsed.timestampMs ?? Date.now(),
          durationSec: recording.duration,
          filename: title,
          mediaContentId,
          thumbnailUrl: typeof child.thumbnail === "string" ? child.thumbnail : "",
          source: "media_source"
        });
      }
      return clips.sort((a, b) => a.timestampMs - b.timestampMs).slice(-recording.max_clips);
    } catch (_error) {
      return [];
    }
  }
  async function resolveCameraClipUrl(hass, mediaContentId) {
    const id = String(mediaContentId || "").trim();
    if (!id) return "";
    if (/^(?:https?:|blob:|\/)/i.test(id)) return id;
    if (typeof hass?.callWS !== "function") return "";
    try {
      const response = await hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: id
      });
      const url = isObject(response) ? String(response.url || "").trim() : "";
      if (!url) return "";
      if (typeof hass.hassUrl === "function" && url.startsWith("/")) {
        return hass.hassUrl(url);
      }
      return url;
    } catch (_error) {
      return "";
    }
  }

  // src/shared/hass-context.ts
  var captureHassContext = (hass) => ({
    present: Boolean(hass),
    connection: hass?.connection,
    auth: hass?.auth,
    user: hass?.user?.id || "",
    admin: hass?.user?.is_admin === true
  });
  var sameHassContext = (a, b) => a.present === b.present && a.connection === b.connection && a.auth === b.auth && a.user === b.user && a.admin === b.admin;

  // src/shared/url-query.ts
  function appendUrlQueryParam(url, key, value, replaceExisting = false) {
    const rawUrl = String(url || "").trim();
    if (!rawUrl || value === null || value === void 0 || value === "") {
      return rawUrl;
    }
    const fragmentIndex = rawUrl.indexOf("#");
    const base = fragmentIndex < 0 ? rawUrl : rawUrl.slice(0, fragmentIndex);
    const fragment = fragmentIndex < 0 ? "" : rawUrl.slice(fragmentIndex);
    const encodedKey = encodeURIComponent(String(key));
    const encodedValue = encodeURIComponent(String(value));
    const escapedKey = encodedKey.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const existingPattern = new RegExp(`([?&])${escapedKey}=[^&]*`);
    if (replaceExisting && existingPattern.test(base)) {
      return base.replace(existingPattern, `$1${encodedKey}=${encodedValue}`) + fragment;
    }
    return `${base}${base.includes("?") ? "&" : "?"}${encodedKey}=${encodedValue}${fragment}`;
  }

  // src/shared/editor-entity-helpers.ts
  function getStubEntityId(hass, domains = [], entities = [], entitiesFallback = []) {
    return window.NodaliaUtils.findStubEntityIds(hass, entities, entitiesFallback, domains, 1)[0] || "";
  }
  function applyStubEntity(config, hass, domains, entities = [], entitiesFallback = []) {
    const entityId = getStubEntityId(hass, domains, entities, entitiesFallback);
    if (!entityId) return config;
    config.entity = entityId;
    config.name = hass?.states?.[entityId]?.attributes?.friendly_name || entityId;
    return config;
  }

  // src/shared/editor-array-paths.ts
  var isObject2 = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  var isUnsafeConfigPathKey = (key) => key === "__proto__" || key === "constructor" || key === "prototype";
  var readNode = (node, key) => {
    if (!Object.prototype.hasOwnProperty.call(node, key)) return void 0;
    return Array.isArray(node) ? /^\d+$/.test(key) ? node[Number(key)] : void 0 : node[key];
  };
  function writeNode(node, key, value) {
    if (!Array.isArray(node)) {
      Object.defineProperty(node, key, { configurable: true, enumerable: true, writable: true, value });
      return true;
    }
    if (!/^\d+$/.test(key)) return false;
    const index = Number(key);
    if (!Number.isSafeInteger(index) || index >= 4294967295) return false;
    node[index] = value;
    return true;
  }
  function setByPath(target, path, value) {
    if (!isObject2(target) && !Array.isArray(target) || typeof path !== "string") return;
    const parts = String(path || "").split(".");
    if (!parts.length || parts.some((part) => isUnsafeConfigPathKey(part))) return;
    let cursor = target;
    for (let index = 0; index < parts.length - 1; index += 1) {
      const key = parts[index];
      if (key === void 0) return;
      const child = readNode(cursor, key);
      if (isObject2(child) || Array.isArray(child)) {
        cursor = child;
      } else {
        const next = /^\d+$/.test(parts[index + 1] ?? "") ? [] : {};
        if (!writeNode(cursor, key, next)) return;
        cursor = next;
      }
    }
    const leaf = parts[parts.length - 1];
    if (leaf !== void 0) writeNode(cursor, leaf, value);
  }

  // src/cards/camera/camera-defaults.ts
  var DEFAULT_CONFIG = {
    entity: "",
    cameras: [],
    name: "",
    layout: CAMERA_LAYOUT,
    presentation: CAMERA_PRESENTATION,
    language: "auto",
    show_name: false,
    show_state: false,
    show_status_chips: false,
    show_last_changed: false,
    show_preview_age: true,
    camera_streams: [],
    camera_tap_actions: [],
    camera_actions: [],
    camera_detectors: [],
    event_recording: { ...DEFAULT_EVENT_RECORDING },
    expanded_actions: [],
    tap_action: "toggle",
    tap_service: "",
    tap_service_data: "",
    tap_service_target: "",
    tap_url: "",
    navigation_path: "",
    tap_new_tab: false,
    hold_action: "none",
    hold_service: "",
    hold_service_data: "",
    hold_service_target: "",
    hold_url: "",
    hold_navigation_path: "",
    hold_new_tab: false,
    security: {
      strict_service_actions: true,
      allowed_services: [],
      allowed_service_domains: []
    },
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false
    },
    animations: {
      enabled: true,
      content_duration: 420,
      button_bounce_duration: 320
    },
    styles: {
      card: {
        background: "var(--ha-card-background)",
        border: "none",
        border_radius: "var(--nodalia-card-border-radius, 28px)",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "14px",
        gap: "10px"
      },
      preview: {
        aspect_ratio: "16 / 9",
        border_radius: "18px",
        overlay_strength: 0.42,
        min_height: "220px",
        mosaic_gap: "0px"
      },
      title_size: "15px",
      subtitle_size: "12px",
      chip_height: "24px",
      chip_font_size: "11px",
      chip_padding: "0 9px",
      chip_border_radius: "999px"
    }
  };

  // src/cards/camera/camera-helpers.ts
  function mergeConfig(base, override) {
    if (Array.isArray(base)) {
      return Array.isArray(override) ? override.map((item) => cloneConfigValue(item)) : cloneConfigValue(base);
    }
    if (!isObject(base)) {
      return override === void 0 ? base : override;
    }
    const result = {};
    const source = isObject(override) ? override : {};
    const keys = /* @__PURE__ */ new Set([...Object.keys(base), ...Object.keys(source)]);
    keys.forEach((key) => {
      if (window.NodaliaUtils?.isUnsafeConfigPathKey?.(key)) {
        return;
      }
      if (isObject(base[key]) && isObject(source[key]) && !Array.isArray(base[key])) {
        result[key] = mergeConfig(base[key], source[key]);
        return;
      }
      result[key] = source[key] === void 0 ? cloneConfigValue(base[key]) : cloneConfigValue(source[key]);
    });
    return result;
  }
  function normalizeTextKey(value) {
    return String(value ?? "").trim().toLowerCase();
  }
  function isUnavailableState(state) {
    const key = normalizeTextKey(state?.state);
    return key === "unavailable" || key === "unknown";
  }
  function appendQueryParam(url, key, value) {
    return appendUrlQueryParam(url, key, value);
  }
  function isUsableCameraAccessToken(token) {
    const value = String(token ?? "").trim();
    return Boolean(value) && value !== "undefined" && value !== "null";
  }
  function parseCameraProxyAuth(url) {
    try {
      const parsed = new URL(String(url || "").trim(), "http://localhost");
      const match = parsed.pathname.match(/\/api\/camera_proxy\/([^/?]+)/i);
      return {
        entityId: match ? decodeURIComponent(match[1] ?? "") : "",
        accessToken: String(parsed.searchParams.get("token") || "").trim()
      };
    } catch (_error) {
      return { entityId: "", accessToken: "" };
    }
  }
  var relativeTimeFormatCache = /* @__PURE__ */ new Map();
  var RELATIVE_TIME_FORMAT_CACHE_LIMIT = 32;
  function getRelativeTimeFormatter(locale, numeric) {
    const key = `${locale}|${numeric}`;
    let formatter = relativeTimeFormatCache.get(key);
    if (!formatter) {
      formatter = new Intl.RelativeTimeFormat(locale, { numeric, style: "short" });
      if (relativeTimeFormatCache.size >= RELATIVE_TIME_FORMAT_CACHE_LIMIT) {
        const oldest = relativeTimeFormatCache.keys().next().value;
        if (oldest !== void 0) relativeTimeFormatCache.delete(oldest);
      }
      relativeTimeFormatCache.set(key, formatter);
    }
    return formatter;
  }
  function formatRelativeAge(timestamp, locale = "en", now = Date.now()) {
    const value = (timestamp instanceof Date ? timestamp : typeof timestamp === "string" || typeof timestamp === "number" ? new Date(timestamp) : new Date(Number.NaN)).getTime();
    if (!Number.isFinite(value) || !Number.isFinite(now)) {
      return "";
    }
    const elapsedSeconds = Math.max(0, Math.floor((Number(now) - value) / 1e3));
    let amount = elapsedSeconds;
    let unit = "second";
    if (elapsedSeconds >= 86400) {
      amount = Math.max(1, Math.floor(elapsedSeconds / 86400));
      unit = "day";
    } else if (elapsedSeconds >= 3600) {
      amount = Math.max(1, Math.floor(elapsedSeconds / 3600));
      unit = "hour";
    } else if (elapsedSeconds >= 60) {
      amount = Math.max(1, Math.floor(elapsedSeconds / 60));
      unit = "minute";
    }
    try {
      return getRelativeTimeFormatter(locale || "en", unit === "second" ? "always" : "auto").format(-amount, unit);
    } catch (_error) {
      if (amount === 0) return "now";
      const suffix = amount === 1 ? unit : `${unit}s`;
      return `${amount} ${suffix} ago`;
    }
  }
  function parseServiceData(rawValue) {
    if (!rawValue) {
      return {};
    }
    if (isObject(rawValue)) {
      return cloneConfigValue(rawValue);
    }
    try {
      const parsed = typeof rawValue === "string" ? JSON.parse(rawValue) : void 0;
      return isObject(parsed) ? parsed : {};
    } catch (_error) {
      return {};
    }
  }
  function fireEvent(node, type, detail, options) {
    node.dispatchEvent(new CustomEvent(type, {
      bubbles: options?.bubbles !== false,
      composed: options?.composed !== false,
      cancelable: options?.cancelable === true,
      detail
    }));
  }
  function stripEqualToDefaults(config, defaults = DEFAULT_CONFIG) {
    const result = cloneConfigValue(isObject(config) ? config : {});
    const walk = (current, base, path = "") => {
      if (!isObject(current) || !isObject(base)) {
        return;
      }
      Object.keys(current).forEach((key) => {
        const nextPath = path ? `${path}.${key}` : key;
        if (isObject(current[key]) && isObject(base[key]) && !Array.isArray(current[key])) {
          const child = current[key];
          if (!isObject(child)) return;
          walk(child, base[key], nextPath);
          if (!Object.keys(child).length) {
            delete current[key];
          }
          return;
        }
        if (JSON.stringify(current[key]) === JSON.stringify(base[key])) {
          delete current[key];
        }
      });
    };
    walk(result, defaults);
    return result;
  }
  function normalizeCameraEntityId(value) {
    if (isObject(value)) {
      return String(value.entity ?? value.entity_id ?? "").trim();
    }
    return String(value ?? "").trim();
  }
  function normalizeCameras(value = {}) {
    const config = isObject(value) ? value : {};
    const seen = /* @__PURE__ */ new Set();
    const ids = [];
    const pushId = (value2) => {
      const id = normalizeCameraEntityId(value2);
      if (!id || seen.has(id)) {
        return;
      }
      seen.add(id);
      ids.push(id);
    };
    if (Array.isArray(config.cameras)) {
      config.cameras.forEach(pushId);
    }
    pushId(config.entity);
    return ids.slice(0, MAX_CAMERAS);
  }
  function normalizeExpandedActions(rawActions = []) {
    if (!Array.isArray(rawActions)) {
      return [];
    }
    return rawActions.map((item) => {
      if (!isObject(item)) {
        return null;
      }
      const entity = String(item.entity ?? "").trim();
      if (!entity) {
        return null;
      }
      const action = normalizeTextKey(item.tap_action || "toggle");
      return {
        entity,
        name: String(item.name ?? "").trim(),
        icon: String(item.icon ?? "").trim(),
        icon_color: String(item.icon_color ?? item.iconColor ?? "").trim(),
        tap_action: TAP_ACTIONS.has(action) ? action : "toggle",
        tap_service: String(item.tap_service ?? "").trim(),
        tap_service_data: isObject(item.tap_service_data) ? cloneConfigValue(item.tap_service_data) : String(item.tap_service_data ?? "").trim(),
        tap_service_target: isObject(item.tap_service_target) ? cloneConfigValue(item.tap_service_target) : String(item.tap_service_target ?? "").trim(),
        tap_url: String(item.tap_url ?? "").trim(),
        navigation_path: String(item.navigation_path ?? "").trim(),
        tap_new_tab: item.tap_new_tab === true
      };
    }).filter((item) => item !== null).slice(0, 8);
  }
  function normalizeCameraActions(rawActions = [], cameraIds = []) {
    if (!Array.isArray(rawActions)) {
      return [];
    }
    const ids = Array.isArray(cameraIds) ? cameraIds.filter((id) => typeof id === "string") : [];
    const validCameras = new Set(ids);
    return rawActions.map((item) => {
      if (!isObject(item)) {
        return null;
      }
      const camera = normalizeCameraEntityId(item.camera ?? item.camera_entity ?? item.camera_id) || ids[0] || "";
      const action = normalizeExpandedActions([item])[0];
      if (!camera || !action || validCameras.size && !validCameras.has(camera)) {
        return null;
      }
      return { camera, ...action };
    }).filter((item) => item !== null).slice(0, MAX_CAMERAS * 8);
  }
  function normalizeCameraTapActions(rawActions = [], cameraIds = []) {
    if (!Array.isArray(rawActions)) {
      return [];
    }
    const ids = Array.isArray(cameraIds) ? cameraIds.filter((id) => typeof id === "string") : [];
    const validCameras = new Set(ids);
    const seen = /* @__PURE__ */ new Set();
    const applyTap = window.NodaliaUtils?.applyCardTapActionField?.bind(window.NodaliaUtils);
    const serializeActionObject = (value) => isObject(value) ? JSON.stringify(value) : String(value ?? "").trim();
    return rawActions.map((item) => {
      if (!isObject(item)) {
        return null;
      }
      const camera = normalizeCameraEntityId(item.camera ?? item.camera_entity ?? item.camera_id) || ids[0] || "";
      if (!camera || seen.has(camera) || validCameras.size && !validCameras.has(camera)) {
        return null;
      }
      seen.add(camera);
      const normalized = {
        camera,
        tap_action: item.tap_action ?? "toggle",
        tap_service: item.tap_service ?? "",
        tap_service_data: item.tap_service_data ?? "",
        tap_service_target: item.tap_service_target ?? "",
        tap_url: item.tap_url ?? "",
        navigation_path: item.navigation_path ?? "",
        tap_new_tab: item.tap_new_tab === true
      };
      if (typeof applyTap === "function") {
        applyTap(normalized, {
          actionKey: "tap_action",
          serviceKey: "tap_service",
          serviceDataKey: "tap_service_data",
          serviceTargetKey: "tap_service_target",
          urlKey: "tap_url",
          navigationKey: "navigation_path",
          newTabKey: "tap_new_tab"
        }, item.tap_action ?? "toggle", "toggle");
      }
      const action = normalizeTextKey(normalized.tap_action || "toggle");
      const tapAction = TAP_ACTIONS.has(action) ? action : "toggle";
      const tapUrl = String(normalized.tap_url ?? "").trim();
      const navigationPath = String(normalized.navigation_path ?? "").trim();
      return {
        camera,
        tap_action: tapAction,
        tap_service: String(normalized.tap_service ?? "").trim(),
        tap_service_data: serializeActionObject(normalized.tap_service_data),
        tap_service_target: serializeActionObject(normalized.tap_service_target),
        tap_url: tapUrl,
        navigation_path: tapAction === "navigate" && !navigationPath && tapUrl ? tapUrl : navigationPath,
        tap_new_tab: normalized.tap_new_tab === true
      };
    }).filter((item) => item !== null).slice(0, MAX_CAMERAS);
  }
  function compactCameraTapAction(rawAction = {}, fallbackAction = "toggle") {
    const source = isObject(rawAction) ? rawAction : { tap_action: rawAction };
    const action = TAP_ACTIONS.has(normalizeTextKey(source.tap_action)) ? normalizeTextKey(source.tap_action) : fallbackAction;
    const compact = { tap_action: action };
    if (action === "service") {
      compact.tap_service = String(source.tap_service || "").trim();
      if (String(source.tap_service_data || "").trim()) compact.tap_service_data = source.tap_service_data;
      if (String(source.tap_service_target || "").trim()) compact.tap_service_target = source.tap_service_target;
    } else if (action === "url") {
      compact.tap_url = String(source.tap_url || "").trim();
      if (source.tap_new_tab === true) compact.tap_new_tab = true;
    } else if (action === "navigate") {
      compact.navigation_path = String(source.navigation_path || source.tap_url || "").trim();
    }
    return compact;
  }
  function compactCameraTapActions(rawActions = [], globalTapConfig = "toggle") {
    if (!Array.isArray(rawActions)) return [];
    const fallback = compactCameraTapAction(globalTapConfig, "toggle");
    return rawActions.map((item) => {
      if (!isObject(item) || !item.camera) {
        return null;
      }
      const actionConfig = compactCameraTapAction(item, "toggle");
      if (JSON.stringify(actionConfig) === JSON.stringify(fallback)) {
        return null;
      }
      return { camera: item.camera, ...actionConfig };
    }).filter((item) => item !== null);
  }
  function cameraStreamName(entityId) {
    return String(entityId || "").trim().replace(/^camera\./, "");
  }
  function normalizeCameraStreams(rawStreams = [], cameraIds = []) {
    if (!Array.isArray(rawStreams)) {
      return [];
    }
    const ids = Array.isArray(cameraIds) ? cameraIds.filter((id) => typeof id === "string") : [];
    const validCameras = new Set(ids);
    const seen = /* @__PURE__ */ new Set();
    return rawStreams.map((item) => {
      if (!isObject(item)) {
        return null;
      }
      const camera = normalizeCameraEntityId(item.camera ?? item.camera_entity ?? item.camera_id) || ids[0] || "";
      if (!camera || seen.has(camera) || validCameras.size && !validCameras.has(camera)) {
        return null;
      }
      seen.add(camera);
      const configuredProvider = normalizeTextKey(item.provider || "home_assistant").replaceAll("-", "_");
      const rawProvider = configuredProvider === "advanced_camera_card" ? "frigate_go2rtc" : configuredProvider;
      const provider = STREAM_PROVIDERS.has(rawProvider) ? rawProvider : "home_assistant";
      const rawMode = normalizeTextKey(item.mode || "auto");
      return {
        camera,
        provider,
        client_id: String(item.client_id ?? item.frigate_client_id ?? "frigate").trim() || "frigate",
        base_url: String(item.base_url ?? item.baseUrl ?? "").trim(),
        stream: String(item.stream ?? item.stream_name ?? "").trim(),
        mode: STREAM_MODES.has(rawMode) ? rawMode : "auto",
        url: String(item.url ?? "").trim(),
        muted: item.muted !== false,
        controls: item.controls === true
      };
    }).filter((item) => item !== null).slice(0, MAX_CAMERAS);
  }
  function compactCameraStreams(rawStreams = []) {
    if (!Array.isArray(rawStreams)) return [];
    return rawStreams.map((item) => {
      if (!isObject(item)) return null;
      if (item.provider === "frigate_go2rtc") {
        return {
          camera: item.camera,
          provider: "frigate_go2rtc",
          stream: item.stream,
          ...item.client_id && item.client_id !== "frigate" ? { client_id: item.client_id } : {},
          ...item.mode && item.mode !== "auto" ? { mode: item.mode } : {},
          ...item.muted === false ? { muted: false } : {},
          ...item.controls === true ? { controls: true } : {}
        };
      }
      if (item.provider === "go2rtc") {
        return {
          camera: item.camera,
          provider: "go2rtc",
          base_url: item.base_url,
          stream: item.stream,
          ...item.mode && item.mode !== "auto" ? { mode: item.mode } : {}
        };
      }
      if (item.provider === "iframe") {
        return {
          camera: item.camera,
          provider: "iframe",
          url: item.url
        };
      }
      if (item.muted !== false && item.controls !== true) {
        return null;
      }
      return {
        camera: item.camera,
        provider: "home_assistant",
        ...item.muted === false ? { muted: false } : {},
        ...item.controls === true ? { controls: true } : {}
      };
    }).filter((item) => item !== null);
  }
  var SIGNED_PATH_CACHE = /* @__PURE__ */ new WeakMap();
  var signedPathContexts = /* @__PURE__ */ new WeakMap();
  function signedPathCacheForHass(hass) {
    const owner = hass?.connection || hass?.auth || hass;
    if (!owner || typeof owner !== "object" && typeof owner !== "function") {
      return null;
    }
    let cache = SIGNED_PATH_CACHE.get(owner);
    const context = captureHassContext(hass);
    const previous = signedPathContexts.get(owner);
    if (!cache || !previous || !sameHassContext(previous, context)) {
      signedPathContexts.set(owner, context);
      cache = /* @__PURE__ */ new Map();
      SIGNED_PATH_CACHE.set(owner, cache);
    }
    return cache;
  }
  async function signHomeAssistantPath(hass, path, expires = 24 * 60 * 60) {
    if (typeof path !== "string" || !path || typeof hass?.callWS !== "function") {
      return "";
    }
    if (!Number.isFinite(expires)) expires = 24 * 60 * 60;
    const cache = signedPathCacheForHass(hass);
    const cacheKey = `${path}|${expires}`;
    const cached = cache?.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.promise;
    }
    const promise = Promise.resolve(hass.callWS({
      type: "auth/sign_path",
      path,
      expires
    })).then((response) => {
      const signedPath = isObject(response) && typeof response.path === "string" ? response.path.trim() : "";
      if (!signedPath) {
        throw new Error("Home Assistant returned an empty signed go2rtc path");
      }
      return typeof hass?.hassUrl === "function" ? hass.hassUrl(signedPath) : new URL(signedPath, window.location.origin).toString();
    });
    if (cache && cache.size >= 64 && !cache.has(cacheKey)) {
      const oldest = cache.keys().next().value;
      if (oldest !== void 0) cache.delete(oldest);
    }
    cache?.set(cacheKey, {
      expiresAt: Date.now() + Math.max(0, Math.min(expires, Math.max(60, expires - 300))) * 1e3,
      promise
    });
    try {
      return await promise;
    } catch (error) {
      if (cache?.get(cacheKey)?.promise === promise) {
        cache.delete(cacheKey);
      }
      throw error;
    }
  }
  async function resolveGo2rtcPlayerSource(hass, value) {
    const streamConfig = isObject(value) ? value : {};
    const stream = String(streamConfig?.stream || "").trim();
    if (streamConfig?.provider === "frigate_go2rtc") {
      return signHomeAssistantPath(
        hass,
        buildFrigateGo2rtcPath(streamConfig.client_id, stream)
      );
    }
    if (streamConfig?.provider !== "go2rtc") {
      return "";
    }
    const endpoint = buildGo2rtcWebSocketEndpoint(streamConfig.base_url, stream);
    if (!endpoint || !isMixedContentUrl(endpoint)) {
      return endpoint;
    }
    const components = Array.isArray(hass?.config?.components) ? hass.config.components : [];
    if (!components.includes("hass_web_proxy") || typeof hass?.callService !== "function") {
      return "";
    }
    await hass.callService("hass_web_proxy", "create_proxied_url", {
      url_pattern: endpoint,
      open_limit: 0,
      ttl: 24 * 60 * 60
    });
    const proxyPath = `/api/hass_web_proxy/v0/ws?url=${encodeURIComponent(endpoint)}`;
    return signHomeAssistantPath(hass, proxyPath);
  }

  // src/cards/camera/camera-config.ts
  var STUB_CONFIG = {
    entity: "camera.entrada",
    name: "Entrada"
  };
  function normalizeConfig(rawConfig = {}) {
    const raw = isObject(rawConfig) ? rawConfig : {};
    const config = mergeConfig(DEFAULT_CONFIG, raw);
    const cameraIds = normalizeCameras(config);
    config.cameras = cameraIds;
    config.entity = cameraIds[0] || String(config.entity ?? "").trim();
    config.layout = CAMERA_LAYOUT;
    config.presentation = CAMERA_PRESENTATION;
    const camera_streams = normalizeCameraStreams(config.camera_streams, cameraIds);
    config.camera_streams = camera_streams;
    const camera_tap_actions = normalizeCameraTapActions(config.camera_tap_actions, cameraIds);
    config.camera_tap_actions = camera_tap_actions;
    const camera_actions = normalizeCameraActions(config.camera_actions, cameraIds);
    config.camera_actions = camera_actions;
    const camera_detectors = normalizeCameraDetectors(config.camera_detectors, cameraIds);
    config.camera_detectors = camera_detectors;
    const event_recording = normalizeEventRecording(config.event_recording);
    config.event_recording = event_recording;
    const expanded_actions = normalizeExpandedActions(config.expanded_actions);
    config.expanded_actions = expanded_actions;
    config.language = String(config.language ?? "auto").trim() || "auto";
    config.security = window.NodaliaUtils?.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? { ...DEFAULT_CONFIG.security, ...isObject(config.security) ? config.security : {} };
    const applyTap = window.NodaliaUtils?.applyCardTapActionField?.bind(window.NodaliaUtils);
    if (typeof applyTap === "function") {
      applyTap(config, {
        actionKey: "tap_action",
        serviceKey: "tap_service",
        serviceDataKey: "tap_service_data",
        serviceTargetKey: "tap_service_target",
        urlKey: "tap_url",
        navigationKey: "navigation_path",
        newTabKey: "tap_new_tab"
      }, raw.tap_action ?? config.tap_action, "more-info");
      applyTap(config, {
        actionKey: "hold_action",
        serviceKey: "hold_service",
        serviceDataKey: "hold_service_data",
        serviceTargetKey: "hold_service_target",
        urlKey: "hold_url",
        navigationKey: "hold_navigation_path",
        newTabKey: "hold_new_tab"
      }, raw.hold_action ?? config.hold_action, "none");
    }
    config.tap_action = TAP_ACTIONS.has(normalizeTextKey(config.tap_action)) ? normalizeTextKey(config.tap_action) : DEFAULT_CONFIG.tap_action;
    config.hold_action = HOLD_ACTIONS.has(normalizeTextKey(config.hold_action)) ? normalizeTextKey(config.hold_action) : DEFAULT_CONFIG.hold_action;
    const serializeActionObject = (value) => isObject(value) ? JSON.stringify(value) : String(value ?? "").trim();
    config.tap_service = String(config.tap_service ?? "").trim();
    config.tap_service_data = serializeActionObject(config.tap_service_data);
    config.tap_service_target = serializeActionObject(config.tap_service_target);
    config.tap_url = String(config.tap_url ?? "").trim();
    config.navigation_path = String(config.navigation_path ?? "").trim();
    config.hold_service = String(config.hold_service ?? "").trim();
    config.hold_service_data = serializeActionObject(config.hold_service_data);
    config.hold_service_target = serializeActionObject(config.hold_service_target);
    config.hold_url = String(config.hold_url ?? "").trim();
    config.hold_navigation_path = String(config.hold_navigation_path ?? "").trim();
    if (config.tap_action === "navigate" && !config.navigation_path && config.tap_url) {
      config.navigation_path = config.tap_url;
    }
    if (config.hold_action === "navigate" && !config.hold_navigation_path && config.hold_url) {
      config.hold_navigation_path = config.hold_url;
    }
    const styles = window.NodaliaUtils.sanitizeStyleTree(config.styles, DEFAULT_CONFIG.styles);
    const fields = {
      entity: String(config.entity),
      language: String(config.language),
      layout: CAMERA_LAYOUT,
      presentation: CAMERA_PRESENTATION,
      cameras: cameraIds,
      camera_streams,
      camera_tap_actions,
      camera_actions,
      camera_detectors,
      event_recording,
      expanded_actions,
      styles,
      security: isObject(config.security) ? config.security : { ...DEFAULT_CONFIG.security }
    };
    const normalized = { ...config, ...fields };
    return normalized;
  }

  // src/shared/card-focus.css
  var card_focus_default = ':host{--nodalia-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);--nodalia-ease-settle: cubic-bezier(0.16, 1, 0.3, 1);--nodalia-ease-bounce: cubic-bezier(0.32, 1.38, 0.56, 1);--nodalia-ease-press: cubic-bezier(0.2, 0.85, 0.3, 1);font-family:var(--nodalia-font-family, ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Nunito", "Quicksand", "Varela Round", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}button,input,select,textarea{font-family:inherit}ha-card{--ha-card-border-width: 0px;--ha-card-border-color: transparent;transition:background 320ms var(--nodalia-ease-spring),box-shadow 320ms var(--nodalia-ease-spring),transform 260ms var(--nodalia-ease-spring),scale 240ms var(--nodalia-ease-spring)}:is(button,[role=button],a[href]){touch-action:manipulation}:is(button,[role=button]):not(:disabled){transition-timing-function:var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled):not(ha-card){transition-property:transform,scale,background,background-color,box-shadow,color,opacity;transition-duration:240ms}:is(button,[role=button]):not(:disabled):not(ha-card):active{scale:0.94;transition-duration:75ms;transition-timing-function:var(--nodalia-ease-press)}ha-card[role=button]:not([aria-disabled=true]):active{scale:0.985;transition-duration:85ms;transition-timing-function:var(--nodalia-ease-press)}@media(prefers-reduced-motion:reduce){ha-card,:is(button,[role=button]):not(:disabled):active{scale:none!important;transform:none!important;transition:none!important}}[data-nodalia-card-focus-frame]{display:none;position:absolute;box-sizing:border-box;border:2px solid var(--primary-color, #71c0ff);border-radius:inherit;pointer-events:none;z-index:100}:host(:focus-within) [data-nodalia-card-focus-frame],:is(ha-card,.insignia-card,.media-player-card):focus-within>[data-nodalia-card-focus-frame]{display:block}:is(ha-card,.insignia-card,.media-player-card,[data-nodalia-focus=card]){outline:none!important}:is(button,a[href],summary,[role=button],[role=slider],[tabindex]):not(input,select,textarea){outline:none}:host([data-nodalia-keyboard-focus]) :is(button,a[href],summary,[role=button],[role=slider],[tabindex]):focus-visible:not(input,select,textarea,[data-nodalia-pointer-focus],[data-nodalia-focus=card],ha-card,.insignia-card,.media-player-card){outline:2px solid var(--primary-color, #71c0ff);outline-offset:-3px}';

  // src/cards/camera/camera-expanded.css
  var camera_expanded_default = ".camera-card__expanded{display:none;inset:0;position:fixed;z-index:2147483001}.camera-card__expanded.is-open{display:block}.camera-card__expanded.is-open .camera-card__expanded-backdrop{animation:camera-expanded-backdrop-in 240ms cubic-bezier(0.22,1,0.36,1) both}.camera-card__expanded.is-open .camera-card__expanded-panel{animation:camera-expanded-panel-in 320ms cubic-bezier(0.22,1,0.36,1) both}.camera-card__expanded-backdrop{-webkit-backdrop-filter:blur(22px) saturate(1.15);backdrop-filter:blur(22px) saturate(1.15);background:rgba(8,10,16,0.64);border:0;cursor:pointer;height:100%;inset:0;margin:0;padding:0;position:absolute;width:100%}.camera-card__expanded-panel{background:radial-gradient(circle at 12% 8%,color-mix(in srgb,var(--primary-color, #4da3ff) 14%,transparent) 0%,transparent 44%),var(--ha-card-background, #181b22);border:0;border-radius:30px;box-shadow:0 32px 84px rgba(0,0,0,0.5),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);display:grid;gap:16px;inset:auto;left:50%;max-height:min(90vh,920px);max-width:min(96vw,1080px);overflow:auto;padding:20px;position:absolute;top:50%;transform:translate(-50%,-50%);width:min(96vw,1080px)}.camera-card__expanded-toolbar{align-items:center;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-inline:2px}.camera-card__expanded-lead{align-items:center;display:flex;gap:12px;min-width:0}.camera-card__expanded-icon{align-items:center;background:color-mix(in srgb,var(--primary-color, #4da3ff) 18%,color-mix(in srgb,var(--primary-text-color) 6%,transparent));border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 10%,transparent);color:var(--primary-color, #4da3ff);display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;width:40px}.camera-card__expanded-icon ha-icon{--mdc-icon-size: 20px}.camera-card__expanded-copy{align-items:center;display:flex;flex-wrap:wrap;gap:8px;min-width:0}.camera-card__expanded-title{font-size:18px;font-weight:800;letter-spacing:-0.025em;line-height:1.15;min-width:0}.camera-card__expanded-badge{align-items:center;background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border-radius:999px;color:var(--secondary-text-color);display:inline-flex;font-size:11px;font-weight:700;gap:6px;line-height:1;padding:6px 10px;white-space:nowrap}.camera-card__expanded-badge.is-live{background:color-mix(in srgb,#ff4d6d 18%,transparent);color:#ff6b85}.camera-card__expanded-live-dot{background:#ff4d6d;border-radius:999px;box-shadow:0 0 8px rgba(255,77,109,0.75);display:inline-block;height:6px;width:6px}.camera-card__expanded-toolbar-right{align-items:center;display:inline-flex;flex-wrap:wrap;gap:10px;justify-content:flex-end}.camera-card__expanded-switcher{align-items:center;background:color-mix(in srgb,var(--primary-text-color) 6%,transparent);border-radius:999px;display:inline-flex;gap:4px;padding:4px}.camera-card__expanded-switch{appearance:none;background:transparent;border:0;border-radius:999px;color:var(--secondary-text-color);cursor:pointer;font:inherit;font-size:12px;font-weight:700;line-height:1;min-height:30px;padding:0 12px;transition:background 150ms ease,color 150ms ease}.camera-card__expanded-switch:hover{color:var(--primary-text-color)}.camera-card__expanded-switch.is-active{background:color-mix(in srgb,var(--primary-color, #4da3ff) 22%,color-mix(in srgb,var(--primary-text-color) 8%,transparent));color:var(--primary-text-color)}.camera-card__expanded-close{align-items:center;background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);color:var(--primary-text-color);cursor:pointer;display:inline-flex;height:36px;justify-content:center;transition:background 150ms ease;width:36px}.camera-card__expanded-close:hover{background:color-mix(in srgb,var(--primary-text-color) 14%,transparent)}.camera-card__expanded-stage{aspect-ratio:16 / 9;background:#0b0e14;border-radius:22px;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06),0 12px 32px rgba(0,0,0,0.28);max-height:min(56vh,540px);overflow:hidden;position:relative;width:100%}.camera-card__expanded-poster,.camera-card__expanded-stream,.camera-card__expanded-stream-frame{inset:0;position:absolute}.camera-card__expanded-poster{height:100%;object-fit:contain;width:100%}.camera-card__expanded-stream,.camera-card__expanded-stream>*,.camera-card__expanded-stream-frame{border:0;display:block;height:100%;width:100%}.camera-card__expanded-stream ha-camera-stream{background:#000;object-fit:contain}.camera-card__stream-status{align-items:center;backdrop-filter:blur(14px);background:rgba(12,16,24,0.68);border:0;border-radius:999px;bottom:14px;color:#fff;display:inline-flex;font-size:12px;font-weight:650;gap:7px;left:14px;max-width:calc(100% - 28px);padding:7px 12px;position:absolute;z-index:2}.camera-card__stream-status[hidden]{display:none}.camera-card__stream-indicator{display:grid;flex:0 0 auto;height:17px;place-items:center;width:17px}.camera-card__stream-spinner{animation:camera-card-stream-spin 760ms linear infinite;background:conic-gradient(from 0deg,transparent 0 62%,currentColor 84% 100%);border-radius:50%;height:16px;-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 0);mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 0);transform-origin:50% 50%;width:16px}.camera-card__stream-indicator ha-icon{height:17px;width:17px}.camera-card__stream-indicator ha-icon[hidden],.camera-card__stream-status.is-error .camera-card__stream-spinner{display:none}.camera-card__stream-status.is-error .camera-card__stream-indicator ha-icon{color:var(--error-color, #db4437)}.camera-card__stream-status [data-camera-stream-status-label]{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.camera-card__expanded-actions{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))}.camera-card__expanded-card-host,.camera-card__expanded-card-host>*{display:block;min-width:0;width:100%}.camera-card__clip-stage{background:#070a10;inset:0;position:absolute;z-index:3}.camera-card__clip-video{background:#000;display:block;height:100%;object-fit:contain;width:100%}.camera-card__clip-fallback{align-items:center;display:flex;height:100%;inset:0;justify-content:center;position:absolute;width:100%}.camera-card__clip-fallback img{height:100%;object-fit:contain;width:100%}.camera-card__clip-overlay-badge{-webkit-backdrop-filter:blur(18px);align-items:center;backdrop-filter:blur(18px);background:radial-gradient(circle at 22% 18%,rgba(255,255,255,0.18),transparent 58%),rgba(10,14,22,0.68);border:0;border-radius:999px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 8px 20px rgba(0,0,0,0.32);color:#f8fafc;display:inline-flex;font-size:12px;font-variant-numeric:tabular-nums;font-weight:700;gap:7px;left:14px;padding:6px 12px 6px 9px;position:absolute;top:14px;z-index:5}.camera-card__clip-overlay-badge--live-alert{left:auto;right:14px}.camera-card__clip-overlay-dot{align-items:center;background:color-mix(in srgb,var(--event-color, #60a5fa) 28%,transparent);border-radius:999px;color:var(--event-color, #60a5fa);display:inline-flex;height:22px;justify-content:center;width:22px}.camera-card__clip-overlay-dot ha-icon{--mdc-icon-size: 14px}.camera-card__clip-controls{-webkit-backdrop-filter:blur(20px) saturate(1.25);align-items:center;backdrop-filter:blur(20px) saturate(1.25);background:radial-gradient(circle at 18% 12%,rgba(255,255,255,0.14),transparent 56%),rgba(10,14,22,0.72);border:0;border-radius:999px;bottom:14px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.20),0 12px 28px rgba(0,0,0,0.42);color:#f8fafc;display:flex;gap:8px;left:50%;max-width:calc(100% - 28px);padding:6px 10px;position:absolute;transform:translateX(-50%);width:min(560px,calc(100% - 28px));z-index:5}.camera-card__clip-btn{align-items:center;appearance:none;background:rgba(255,255,255,0.10);border:0;border-radius:999px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.18);color:#f8fafc;cursor:pointer;display:inline-flex;flex:0 0 auto;font:inherit;font-size:11px;font-weight:800;height:32px;justify-content:center;min-width:32px;padding:0 8px;transition:transform 140ms ease,background 140ms ease}.camera-card__clip-btn:hover{background:rgba(255,255,255,0.18);transform:translateY(-1px)}.camera-card__clip-btn ha-icon{--mdc-icon-size: 17px}.camera-card__clip-scrubber{align-items:center;display:flex;flex:1 1 auto;gap:8px;min-width:0}.camera-card__clip-time{color:rgba(248,250,252,0.86);flex:0 0 auto;font-size:11px;font-variant-numeric:tabular-nums;font-weight:700}.camera-card__clip-range{accent-color:#60a5fa;cursor:pointer;flex:1 1 auto;height:4px;margin:0;min-width:60px}.camera-timeline{background:color-mix(in srgb,var(--primary-text-color) 4.2%,transparent);border:0;border-radius:22px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 7%,transparent);display:grid;gap:10px;padding:12px 14px}.camera-timeline__top{align-items:center;display:flex;flex-wrap:wrap;gap:8px 12px;justify-content:space-between}.camera-timeline__filters{align-items:center;display:flex;flex-wrap:wrap;gap:6px}.camera-timeline__filter{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 4%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 10%,transparent),0 4px 10px rgba(0,0,0,0.08);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:11px;font-weight:700;gap:5px;height:28px;padding:0 10px;transition:transform 140ms ease,background 140ms ease,color 140ms ease}.camera-timeline__filter ha-icon{--mdc-icon-size: 14px;color:var(--event-color, currentColor)}.camera-timeline__filter:hover{color:var(--primary-text-color);transform:translateY(-1px)}.camera-timeline__filter.is-active{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),linear-gradient(180deg,color-mix(in srgb,var(--event-color, var(--primary-color, #4da3ff)) 32%,transparent) 0%,color-mix(in srgb,var(--event-color, var(--primary-color, #4da3ff)) 16%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 6px 14px color-mix(in srgb,var(--event-color, var(--primary-color, #4da3ff)) 18%,rgba(0,0,0,0.12));color:var(--primary-text-color)}.camera-timeline__meta{color:var(--secondary-text-color);font-size:11.5px;font-variant-numeric:tabular-nums;font-weight:700;white-space:nowrap}.camera-timeline__rail-row{align-items:center;display:grid;gap:8px;grid-template-columns:auto minmax(0,1fr) auto auto}.camera-timeline__nav{-webkit-backdrop-filter:blur(18px);align-items:center;appearance:none;backdrop-filter:blur(18px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent),0 6px 14px rgba(0,0,0,0.12);color:var(--primary-text-color);cursor:pointer;display:inline-flex;height:36px;justify-content:center;padding:0;transition:transform 140ms ease,opacity 140ms ease;width:36px}.camera-timeline__nav:hover:not(:disabled){transform:translateY(-1px)}.camera-timeline__nav:disabled{cursor:default;opacity:0.35}.camera-timeline__nav ha-icon{--mdc-icon-size: 20px}.camera-timeline__strip{align-items:center;background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--primary-text-color) 8%,transparent) 0 1px,transparent 1px 14px) left bottom / 100% 7px no-repeat,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border-radius:18px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.12);display:flex;gap:8px;min-height:52px;overflow-x:auto;padding:7px 10px 11px;scrollbar-width:none}.camera-timeline__strip::-webkit-scrollbar{display:none}.camera-timeline__empty{align-items:center;color:var(--secondary-text-color);display:inline-flex;font-size:12px;font-weight:600;gap:7px;margin:0 auto;opacity:0.85;padding:4px 8px;white-space:nowrap}.camera-timeline__empty ha-icon{--mdc-icon-size: 16px;opacity:0.72}.camera-timeline__event{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:radial-gradient(circle at 24% 20%,rgba(255,255,255,0.16),transparent 58%),color-mix(in srgb,var(--event-color, #60a5fa) 16%,color-mix(in srgb,var(--primary-text-color) 5%,transparent));border:0;border-radius:999px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.18),0 5px 12px rgba(0,0,0,0.10);color:var(--primary-text-color);cursor:pointer;display:inline-flex;flex:0 0 auto;font:inherit;gap:6px;height:34px;padding:0 11px 0 6px;transition:transform 150ms cubic-bezier(0.22,1,0.36,1),background 150ms ease,box-shadow 150ms ease;white-space:nowrap}.camera-timeline__event:hover{transform:translateY(-1px)}.camera-timeline__event.is-selected{background:radial-gradient(circle at 24% 20%,rgba(255,255,255,0.28),transparent 58%),linear-gradient(180deg,color-mix(in srgb,var(--event-color, #60a5fa) 42%,transparent) 0%,color-mix(in srgb,var(--event-color, #60a5fa) 24%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.32),0 0 0 2px color-mix(in srgb,var(--event-color, #60a5fa) 62%,transparent),0 8px 18px color-mix(in srgb,var(--event-color, #60a5fa) 24%,rgba(0,0,0,0.16));transform:translateY(-1px)}.camera-timeline__event-icon{align-items:center;background:color-mix(in srgb,var(--event-color, #60a5fa) 28%,transparent);border-radius:999px;color:var(--event-color, #60a5fa);display:inline-flex;height:22px;justify-content:center;width:22px}.camera-timeline__event-icon ha-icon{--mdc-icon-size: 13px}.camera-timeline__event-time{font-size:11.5px;font-variant-numeric:tabular-nums;font-weight:800;letter-spacing:-0.01em}.camera-timeline__live-btn{-webkit-backdrop-filter:blur(18px);align-items:center;appearance:none;backdrop-filter:blur(18px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 6px 14px rgba(0,0,0,0.12);color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:800;gap:6px;height:36px;padding:0 14px;transition:transform 150ms ease,background 150ms ease,box-shadow 150ms ease;white-space:nowrap}.camera-timeline__live-btn:hover{transform:translateY(-1px)}.camera-timeline__live-btn.is-live{background:radial-gradient(circle at 24% 18%,rgba(255,255,255,0.24),transparent 58%),linear-gradient(180deg,color-mix(in srgb,#ff4d6d 36%,transparent) 0%,color-mix(in srgb,#ff4d6d 20%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.26),0 8px 18px rgba(255,77,109,0.24);color:#ff6b85}@media(max-width:640px){.camera-timeline__rail-row{grid-template-columns:auto minmax(0,1fr) auto}.camera-timeline__live-btn{grid-column:1 / -1;justify-content:center}}@keyframes camera-card-fade-up{from{opacity:0;transform:translate3d(0,7px,0) scale(0.988)}to{opacity:1;transform:translate3d(0,0,0) scale(1)}}@keyframes camera-expanded-backdrop-in{from{opacity:0}to{opacity:1}}@keyframes camera-expanded-panel-in{from{opacity:0;transform:translate(-50%,calc(-50% + 14px)) scale(0.968)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}@keyframes camera-expanded-sheet-in{from{opacity:0;transform:translate(-50%,24px)}to{opacity:1;transform:translate(-50%,0)}}@keyframes camera-card-stream-spin{to{transform:rotate(360deg)}}@media(max-width:720px){.camera-card__expanded.is-open .camera-card__expanded-panel{animation-name:camera-expanded-sheet-in}.camera-card__expanded-panel{border-radius:18px 18px 0 0;bottom:0;max-height:92vh;max-height:92dvh;top:auto;transform:translateX(-50%);width:100%}}";

  // src/shared/date-time-format.ts
  var CACHE_LIMIT = 48;
  var dateTimeFormatterCache = /* @__PURE__ */ new Map();
  function getDateTimeFormatter(locale, options) {
    const key = `${String(locale || "default")}|${JSON.stringify(options)}`;
    let formatter = dateTimeFormatterCache.get(key);
    if (!formatter) {
      formatter = new Intl.DateTimeFormat(locale, options);
      dateTimeFormatterCache.set(key, formatter);
      if (dateTimeFormatterCache.size > CACHE_LIMIT) {
        const oldest = dateTimeFormatterCache.keys().next().value;
        if (oldest !== void 0) dateTimeFormatterCache.delete(oldest);
      }
    }
    return formatter;
  }

  // src/shared/home-assistant-services.ts
  function callHassService(hass, domain, service, data = {}, target = null) {
    if (!hass?.callService) return;
    const failure = (error) => console.warn("Nodalia Cards: service call failed", `${domain}.${service}`, error);
    try {
      void Promise.resolve(target !== null ? hass.callService(domain, service, data, target) : hass.callService(domain, service, data)).catch(failure);
    } catch (error) {
      failure(error);
    }
  }
  function invokeHassService(host, hass, domain, service, data = {}, target = null) {
    const utils2 = window.NodaliaUtils;
    const invoke = utils2?.invokeHomeAssistantService;
    if (!invoke) {
      callHassService(hass, domain, service, data, target);
      return;
    }
    const failure = (error) => console.warn("Nodalia Cards: service call failed", `${domain}.${service}`, error);
    try {
      void Promise.resolve(invoke.call(utils2, host, hass, domain, service, data, target)).catch(failure);
    } catch (error) {
      failure(error);
    }
  }

  // src/shared/card-elements.ts
  function isLovelaceEditorElement(element) {
    return element instanceof HTMLElement && "setConfig" in element && typeof element.setConfig === "function";
  }

  // src/cards/camera/camera-card.ts
  var isGo2rtcPlayer = (node) => "configure" in node && typeof node.configure === "function";
  var cameraActionElement = (node) => node instanceof HTMLElement && Boolean(node.dataset.cameraAction);
  var _lazyNodaliaCameraCard;
  function loadNodaliaCameraCard() {
    if (_lazyNodaliaCameraCard) {
      return _lazyNodaliaCameraCard;
    }
    class NodaliaCameraCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity({ ...STUB_CONFIG }, hass, ["camera"], entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        return window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, { domains: ["camera"] });
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._contextGeneration = 0;
        this._viewGeneration = 0;
        this._prefetchGeneration = 0;
        this._retryTimers = /* @__PURE__ */ new Map();
        this._hassContextOwner = null;
        this._hassContextAuth = void 0;
        this._hassUserKey = "";
        this._detachPrimaryHold = () => {
        };
        this._suppressNextPrimaryClick = false;
        this._detectorPrevActive = /* @__PURE__ */ new Map();
        this._lastRecordTriggerAt = /* @__PURE__ */ new Map();
        this._clipsByCamera = /* @__PURE__ */ new Map();
        this._selectedClipId = "";
        this._selectedClipUrl = "";
        this._selectedClipLoading = false;
        this._clipFilterType = "all";
        this._clipPlaybackRate = 1;
        this._clipMuted = true;
        this._clipResolveGeneration = 0;
        this._clipBrowseGeneration = 0;
        this._lastRenderSignature = "";
        this._staticRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._expandedOpen = false;
        this._expandedEntityId = "";
        this._selectedClipId = "";
        this._selectedClipUrl = "";
        this._selectedClipLoading = false;
        this._clipResolveGeneration += 1;
        this._clipBrowseGeneration += 1;
        this._expandedReturnFocus = null;
        this._failedImageUrls = /* @__PURE__ */ new Set();
        this._failedCameraTokens = /* @__PURE__ */ new Map();
        this._previewAgeTimer = 0;
        this._expandedCardCache = /* @__PURE__ */ new Map();
        this._expandedCardConfigSignatures = /* @__PURE__ */ new WeakMap();
        this._expandedStreamMountId = 0;
        this._expandedStreamNode = null;
        this._expandedPortal = null;
        this._go2rtcPrefetchOwner = null;
        this._go2rtcPrefetchSignature = "";
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowKeyDown = this._onShadowKeyDown.bind(this);
        this._onWindowKeyDown = this._onWindowKeyDown.bind(this);
        window.NodaliaUtils?.clearDeferTimers?.(this);
      }
      connectedCallback() {
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("keydown", this._onShadowKeyDown);
        window.addEventListener("keydown", this._onWindowKeyDown);
        this._bindPrimaryHold();
        this._animateContentOnNextRender = true;
        this._prefetchGo2rtcSources();
        if (this._hass && this._config) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      disconnectedCallback() {
        this._invalidateCameraContext();
        this._detachPrimaryHold();
        window.NodaliaUtils?.releaseModalFocus?.(this);
        this.shadowRoot?.removeEventListener("click", this._onShadowClick);
        this.shadowRoot?.removeEventListener("keydown", this._onShadowKeyDown);
        window.removeEventListener("keydown", this._onWindowKeyDown);
        this._teardownExpandedPortal();
        this._emitOverlayChange(false);
        this._expandedOpen = false;
        this._expandedEntityId = "";
        this._selectedClipId = "";
        this._selectedClipUrl = "";
        this._selectedClipLoading = false;
        this._clipResolveGeneration += 1;
        this._clipBrowseGeneration += 1;
        this._expandedReturnFocus = null;
        this._expandedStreamMountId += 1;
        this._disposeExpandedStream();
        this._expandedCardCache.clear();
        this._clearPreviewAgeTimer();
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
      }
      setConfig(config) {
        this._invalidateCameraContext();
        this._config = normalizeConfig(config || {});
        this._bindPrimaryHold();
        this._staticRenderSignature = JSON.stringify([
          this._config.camera_streams || [],
          this._config.camera_tap_actions || [],
          this._config.camera_actions || [],
          this._config.camera_detectors || [],
          this._config.event_recording || {},
          this._config.expanded_actions || []
        ]);
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._lastRenderSignature = "";
        this._go2rtcPrefetchSignature = "";
        this._animateContentOnNextRender = true;
        if (this._expandedOpen && !this._getCameraIds().includes(this._expandedEntityId)) this._closeExpanded();
        this._prefetchGo2rtcSources();
        if (!this.isConnected) return;
        this._render();
      }
      set hass(hass) {
        const previousHass = this._hass;
        const owner = hass?.connection || hass?.auth || null;
        const userKey = `${Boolean(hass)}:${hass?.user?.id || ""}:${hass?.user?.is_admin === true}`;
        const changedContext = owner !== this._hassContextOwner || userKey !== this._hassUserKey || this._hassContextAuth !== hass?.auth;
        if (changedContext) {
          this._invalidateCameraContext();
          this._failedImageUrls.clear();
          this._failedCameraTokens.clear();
          this._detectorPrevActive.clear();
          this._clipsByCamera.clear();
          this._selectedClipId = "";
          this._selectedClipUrl = "";
          this._selectedClipLoading = false;
          this._clipResolveGeneration += 1;
          this._clipBrowseGeneration += 1;
          if (this._expandedOpen) {
            this._expandedOpen = false;
            this._expandedEntityId = "";
            this._teardownExpandedPortal();
            this._emitOverlayChange(false);
            window.NodaliaUtils.releaseModalFocus?.(this);
          }
        }
        this._hassContextOwner = owner;
        this._hassContextAuth = hass?.auth;
        this._hassUserKey = userKey;
        this._hass = hass;
        const detectorTriggered = this._evaluateDetectors(hass, !changedContext && Boolean(previousHass));
        if (changedContext) this._bindPrimaryHold();
        const prefetchOwner = hass?.connection || hass?.auth || hass || null;
        if (prefetchOwner !== this._go2rtcPrefetchOwner) {
          this._go2rtcPrefetchOwner = prefetchOwner;
          this._go2rtcPrefetchSignature = "";
        }
        this._prefetchGo2rtcSources();
        if (!this.isConnected) {
          return;
        }
        const nextSignature = this._getRenderSignature(hass);
        if (!changedContext && previousHass && this._expandedOpen && this.shadowRoot?.firstChild) {
          if (detectorTriggered) {
            this._lastRenderSignature = nextSignature;
            this._render();
            return;
          }
          this._lastRenderSignature = nextSignature;
          this._updateExpandedCardsHass();
          this._updateExpandedStreamState();
          return;
        }
        if (!changedContext && previousHass && nextSignature === this._lastRenderSignature && this.shadowRoot?.firstChild) {
          this._updateExpandedCardsHass();
          return;
        }
        this._lastRenderSignature = nextSignature;
        this._render();
      }
      getCardSize() {
        return 3;
      }
      getGridOptions() {
        return {
          rows: "auto",
          columns: "full",
          min_rows: 3,
          min_columns: 3
        };
      }
      _bindPrimaryHold() {
        this._detachPrimaryHold();
        if (!this.isConnected) return;
        this._detachPrimaryHold = window.NodaliaUtils.bindHostPointerHoldGesture?.(this, {
          resolveZone: (event) => {
            const node = event.composedPath().find(cameraActionElement);
            return node?.dataset.cameraAction === "camera-tap" ? node.dataset.cameraEntity || this._config.entity : null;
          },
          shouldBeginHold: () => normalizeTextKey(this._config.hold_action || "none") !== "none",
          onHold: (entityId) => {
            this._triggerHaptic();
            this._performHoldAction(entityId);
          },
          markHoldConsumedClick: () => {
            this._suppressNextPrimaryClick = true;
          },
          releaseHoldConsumedClick: () => {
            this._suppressNextPrimaryClick = false;
          }
        }) || (() => {
        });
      }
      _cancelStreamRetries() {
        this._retryTimers.forEach((resolve, timer) => {
          window.clearTimeout(timer);
          resolve();
        });
        this._retryTimers.clear();
      }
      _invalidateCameraContext() {
        this._detachPrimaryHold();
        ++this._contextGeneration;
        ++this._prefetchGeneration;
        ++this._expandedStreamMountId;
        this._go2rtcPrefetchSignature = "";
        this._suppressNextPrimaryClick = false;
        this._cancelStreamRetries();
        this._disposeExpandedStream();
        this._expandedCardCache.forEach((card) => card.remove());
        this._expandedCardCache.clear();
        window.NodaliaUtils.clearDeferTimers?.(this);
      }
      _waitForStreamRetry() {
        return new Promise((resolve) => {
          const timer = window.setTimeout(() => {
            this._retryTimers.delete(timer);
            resolve();
          }, 350);
          this._retryTimers.set(timer, resolve);
        });
      }
      _getCameraIds() {
        return normalizeCameras(this._config || {});
      }
      _getState(entityId = this._expandedEntityId || this._config?.entity) {
        const id = String(entityId || "").trim();
        return id && this._hass?.states?.[id] ? this._hass.states[id] : null;
      }
      _isFeedPresentation() {
        return true;
      }
      _isMosaicLayout() {
        return true;
      }
      _resolveLanguage() {
        return window.NodaliaI18n?.resolveLanguage?.(this._hass, this._config?.language ?? "auto") ?? "en";
      }
      _cameraUi(path, fallback = "", values = {}) {
        const lang = this._resolveLanguage();
        const pack = window.NodaliaI18n?.strings?.(lang)?.cameraCard || window.NodaliaI18n?.strings?.("en")?.cameraCard || {};
        const value = path.split(".").reduce((cursor, key) => isObject(cursor) && Object.prototype.hasOwnProperty.call(cursor, key) ? cursor[key] : void 0, pack);
        if (value === void 0 || value === null) {
          return fallback;
        }
        return String(value).replace(/\{(\w+)\}/g, (_, key) => values[key] !== void 0 && values[key] !== null ? String(values[key]) : `{${key}}`);
      }
      _getRenderSignature(hass = this._hass) {
        const cameraIds = this._getCameraIds();
        const cameraStates = cameraIds.map((entityId) => {
          const state = hass?.states?.[entityId];
          return [
            entityId,
            state?.state || "",
            state?.last_updated || "",
            state?.attributes?.entity_picture || "",
            state?.attributes?.access_token || "",
            state?.attributes?.frontend_stream_type || "",
            state?.attributes?.friendly_name || "",
            state?.last_changed || ""
          ].join(":");
        });
        const detectorStates = (this._config?.camera_detectors || []).map((detector) => {
          const st = hass?.states?.[detector.entity];
          return `${detector.camera}:${detector.entity}:${isDetectorStateActive(st) ? "1" : "0"}`;
        });
        const joinParts = window.NodaliaRenderSignature?.joinParts;
        const values = [
          cameraIds.join(","),
          this._config?.layout || "",
          this._config?.presentation || "",
          this._config?.name || "",
          String(this._config?.show_name),
          String(this._config?.show_state),
          String(this._config?.show_status_chips),
          String(this._config?.show_last_changed),
          String(this._config?.show_preview_age),
          this._staticRenderSignature || "",
          detectorStates.join("|"),
          this._selectedClipId || "",
          this._selectedClipUrl || "",
          this._selectedClipLoading ? "1" : "0",
          this._clipFilterType || "all",
          this._config?.tap_action || "",
          this._config?.hold_action || "",
          String(this._expandedOpen),
          this._expandedEntityId || "",
          ...cameraStates,
          this._resolveLanguage()
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "camera:", values }]);
        }
        return values.join("|");
      }
      _getTitle(state, entityId = this._config.entity) {
        const configuredName = String(this._config?.name ?? "").trim();
        const primaryEntity = this._getCameraIds()[0] || this._config?.entity;
        return (entityId === primaryEntity ? configuredName : "") || state?.attributes?.friendly_name || entityId || this._config?.entity || this._cameraUi("defaultName", "Camera");
      }
      _translateState(state) {
        const key = normalizeTextKey(state?.state);
        if (key === "streaming") {
          return this._cameraUi("live", "Live");
        }
        if (key === "recording") {
          return this._cameraUi("recording", "Recording");
        }
        if (key === "idle") {
          return this._cameraUi("snapshot", "Snapshot");
        }
        if (key === "unavailable") {
          return this._cameraUi("unavailable", "Unavailable");
        }
        if (key === "unknown") {
          return this._cameraUi("unknown", "Unknown");
        }
        return String(state?.state || this._cameraUi("unknown", "Unknown"));
      }
      _isRecording(state) {
        return normalizeTextKey(state?.state) === "recording" || state?.attributes?.recording === true || state?.attributes?.is_recording === true;
      }
      _isStreaming(state) {
        const key = normalizeTextKey(state?.state);
        return key === "streaming" || key === "recording" || this._isRecording(state);
      }
      _getCameraImageUrl(state = this._getState(), entityId = this._config?.entity) {
        if (!state || !this._hass || !entityId || isUnavailableState(state)) {
          return "";
        }
        const accessToken = String(state.attributes?.access_token || "").trim();
        if (!isUsableCameraAccessToken(accessToken)) {
          return "";
        }
        if (this._failedCameraTokens.get(entityId) === accessToken) {
          return "";
        }
        const path = `/api/camera_proxy/${entityId}?token=${encodeURIComponent(accessToken)}`;
        const resolved = typeof this._hass.hassUrl === "function" ? this._hass.hassUrl(path) : path;
        const refreshToken = String(state.last_updated || state.last_changed || accessToken);
        return appendQueryParam(resolved, "nodalia_ts", refreshToken);
      }
      _rememberFailedImageUrl(url) {
        const value = String(url || "").trim();
        if (!value) {
          return;
        }
        this._failedImageUrls.delete(value);
        this._failedImageUrls.add(value);
        while (this._failedImageUrls.size > MAX_FAILED_IMAGE_URLS) {
          const oldest = this._failedImageUrls.values().next().value;
          if (oldest === void 0) break;
          this._failedImageUrls.delete(oldest);
        }
        const parsed = parseCameraProxyAuth(value);
        if (!parsed.entityId || !isUsableCameraAccessToken(parsed.accessToken)) {
          return;
        }
        this._failedCameraTokens.set(parsed.entityId, parsed.accessToken);
      }
      _clearFailedCameraToken(entityId, accessToken) {
        const id = String(entityId || "").trim();
        if (!id || !isUsableCameraAccessToken(accessToken)) {
          return;
        }
        if (this._failedCameraTokens.get(id) === accessToken) {
          this._failedCameraTokens.delete(id);
        }
      }
      _formatLastChanged(state) {
        if (!state?.last_changed) {
          return "";
        }
        try {
          const locale = this._resolveLanguage();
          const date = new Date(state.last_changed);
          if (Number.isNaN(date.getTime())) {
            return "";
          }
          return getDateTimeFormatter(locale, {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
          }).format(date);
        } catch (_error) {
          return "";
        }
      }
      _formatPreviewAge(state) {
        return formatRelativeAge(
          state?.last_updated || state?.last_changed,
          this._resolveLanguage()
        );
      }
      _clearPreviewAgeTimer() {
        if (!this._previewAgeTimer) {
          return;
        }
        window.clearTimeout(this._previewAgeTimer);
        this._previewAgeTimer = 0;
      }
      _updatePreviewAgeBubbles() {
        if (!this.shadowRoot || this._config?.show_preview_age === false) {
          return;
        }
        this.shadowRoot.querySelectorAll("[data-camera-preview-age]").forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          const entityId = String(node.dataset?.cameraEntity || "").trim();
          const label = this._formatPreviewAge(this._getState(entityId));
          if (!label) {
            node.hidden = true;
            return;
          }
          node.hidden = false;
          node.textContent = label;
          node.setAttribute("aria-label", this._cameraUi("lastUpdated", "Last updated {time}", { time: label }));
        });
      }
      _previewAgeRefreshDelay() {
        const now = Date.now();
        const hasSubMinutePreview = Array.from(this.shadowRoot?.querySelectorAll("[data-camera-preview-age]") || []).some((node) => {
          if (!(node instanceof HTMLElement)) return false;
          const state = this._getState(String(node.dataset?.cameraEntity || "").trim());
          const updatedAt = new Date(state?.last_updated || state?.last_changed || "").getTime();
          return Number.isFinite(updatedAt) && Math.max(0, now - updatedAt) < 6e4;
        });
        return hasSubMinutePreview ? 1e3 : 15e3;
      }
      _schedulePreviewAgeRefresh() {
        this._clearPreviewAgeTimer();
        if (!this.isConnected || this._config?.show_preview_age === false || !this.shadowRoot?.querySelector("[data-camera-preview-age]")) {
          return;
        }
        this._previewAgeTimer = window.setTimeout(() => {
          this._previewAgeTimer = 0;
          this._updatePreviewAgeBubbles();
          this._schedulePreviewAgeRefresh();
        }, this._previewAgeRefreshDelay());
      }
      _getStatusChips(state) {
        if (this._config?.show_status_chips === false || !state) {
          return [];
        }
        const chips = [];
        if (isUnavailableState(state)) {
          chips.push({ label: this._cameraUi("offline", "Offline"), tone: "offline" });
          return chips;
        }
        const layout = normalizeTextKey(this._config?.layout);
        if (this._isRecording(state)) {
          chips.push({ label: this._cameraUi("recording", "Recording"), tone: "recording" });
        } else if (this._isStreaming(state) || layout === "live") {
          chips.push({ label: this._cameraUi("live", "Live"), tone: "live" });
        } else {
          chips.push({ label: this._cameraUi("snapshot", "Snapshot"), tone: "snapshot" });
        }
        if (this._config?.show_last_changed !== false) {
          const lastChanged = this._formatLastChanged(state);
          if (lastChanged) {
            chips.push({
              label: this._cameraUi("lastUpdated", "Last updated {time}", { time: lastChanged }),
              tone: "meta"
            });
          }
        }
        return chips;
      }
      _triggerHaptic(styleOverride = null) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        if (haptics.enabled !== true) {
          return;
        }
        const style = styleOverride || haptics.style || "medium";
        fireEvent(this, "haptic", style, { bubbles: true, composed: true });
      }
      _openMoreInfo(entityId = this._config?.entity) {
        if (entityId) {
          fireEvent(this, "hass-more-info", { entityId });
        }
      }
      _navigateToPath(pathValue) {
        const navigationPath = window.NodaliaUtils?.sanitizeActionUrl?.(pathValue, {
          allowRelative: true,
          allowHash: true
        }) || "";
        if (!navigationPath || navigationPath.includes("://")) {
          return;
        }
        if (this._hass?.navigate) {
          this._hass.navigate(navigationPath);
          return;
        }
        if (window?.history?.pushState) {
          window.history.pushState(null, "", navigationPath);
          window.dispatchEvent(new CustomEvent("location-changed", {
            detail: { replace: false }
          }));
          return;
        }
        fireEvent(this, "hass-navigate", { path: navigationPath });
      }
      _openConfiguredUrl(urlValue, newTab = false) {
        const url = window.NodaliaUtils?.sanitizeActionUrl?.(urlValue, { allowRelative: true }) || "";
        if (!url) {
          return;
        }
        if (newTab) {
          window.open(url, "_blank", "noopener,noreferrer");
          return;
        }
        if (/^(?:https?:)?\/\//i.test(url)) {
          window.open(url, "_self", "noopener,noreferrer");
          return;
        }
        window.history.pushState(null, "", url);
        window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
      }
      _isServiceAllowed(serviceValue) {
        const security = this._config.security;
        if (security.strict_service_actions === false) {
          return true;
        }
        const normalizedService = String(serviceValue || "").trim().toLowerCase();
        if (!normalizedService || !normalizedService.includes(".")) {
          return false;
        }
        const [domain] = normalizedService.split(".");
        const domains = Array.isArray(security.allowed_service_domains) ? security.allowed_service_domains.map((item) => String(item || "").trim().toLowerCase()).filter(Boolean) : [];
        const services = Array.isArray(security.allowed_services) ? security.allowed_services.map((item) => String(item || "").trim().toLowerCase()).filter(Boolean) : [];
        if (!domains.length && !services.length) {
          return false;
        }
        return services.includes(normalizedService) || domains.includes(domain || "");
      }
      _callConfiguredService(serviceValue, rawData = "", rawTarget = "", fallbackEntityId = "") {
        if (!this._hass || !serviceValue) {
          return;
        }
        if (!this._isServiceAllowed(serviceValue)) {
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Camera Card", serviceValue);
          return;
        }
        const [domain, service] = String(serviceValue).split(".");
        if (!domain || !service) {
          return;
        }
        const payload = parseServiceData(rawData);
        const target = parseServiceData(rawTarget);
        const hasExplicitTarget = Object.keys(target).length > 0;
        const entityId = fallbackEntityId || this._config?.entity;
        if (entityId && payload.entity_id === void 0 && !hasExplicitTarget) {
          payload.entity_id = entityId;
        }
        invokeHassService(this, this._hass, domain, service, payload, hasExplicitTarget ? target : null);
      }
      _getCameraTapAction(entityId = this._config?.entity) {
        const camera = String(entityId || this._config?.entity || "").trim();
        const configured = (this._config?.camera_tap_actions || []).find((item) => item?.camera === camera);
        if (configured) {
          return configured;
        }
        return {
          camera,
          tap_action: this._config?.tap_action || "toggle",
          tap_service: this._config?.tap_service || "",
          tap_service_data: this._config?.tap_service_data || "",
          tap_service_target: this._config?.tap_service_target || "",
          tap_url: this._config?.tap_url || "",
          navigation_path: this._config?.navigation_path || "",
          tap_new_tab: this._config?.tap_new_tab === true
        };
      }
      _performCameraTapAction(entityId = this._config.entity, returnTarget = null) {
        const camera = String(entityId || this._config?.entity || "").trim();
        const actionConfig = this._getCameraTapAction(camera);
        const action = normalizeTextKey(actionConfig.tap_action || "toggle");
        switch (action) {
          case "none":
            return;
          case "toggle":
            this._openExpanded(camera, returnTarget);
            return;
          case "more-info":
            this._openMoreInfo(camera);
            return;
          case "service":
            this._callConfiguredService(
              actionConfig.tap_service,
              actionConfig.tap_service_data,
              actionConfig.tap_service_target,
              camera
            );
            return;
          case "url":
            this._openConfiguredUrl(actionConfig.tap_url, actionConfig.tap_new_tab === true);
            return;
          case "navigate":
            this._navigateToPath(actionConfig.navigation_path || actionConfig.tap_url);
            return;
          case "auto":
            this._openMoreInfo(camera);
            return;
          default:
            this._openExpanded(camera, returnTarget);
        }
      }
      _performTapAction(returnTarget = null) {
        this._performCameraTapAction(this._config?.entity, returnTarget);
      }
      _performHoldAction(entityId = this._config.entity) {
        const action = normalizeTextKey(this._config?.hold_action || "none");
        switch (action) {
          case "toggle":
            this._openExpanded(entityId);
            return;
          case "more-info":
            this._openMoreInfo(entityId);
            return;
          case "service":
            this._callConfiguredService(
              this._config?.hold_service,
              this._config?.hold_service_data,
              this._config?.hold_service_target,
              entityId
            );
            return;
          case "url":
            this._openConfiguredUrl(this._config?.hold_url, this._config?.hold_new_tab === true);
            return;
          case "navigate":
            this._navigateToPath(this._config?.hold_navigation_path || this._config?.hold_url);
            return;
          case "auto":
          case "none":
          default:
            return;
        }
      }
      _openExpanded(entityId = this._config.entity, returnTarget = null) {
        const targetEntity = String(entityId || this._config?.entity || "").trim();
        if (this._expandedOpen) {
          if (targetEntity && targetEntity !== this._expandedEntityId) {
            this._expandedEntityId = targetEntity;
            this._selectedClipId = "";
            this._selectedClipUrl = "";
            this._selectedClipLoading = false;
            this._clipFilterType = "all";
            this._expandedStreamMountId += 1;
            this._cancelStreamRetries();
            this._disposeExpandedStream();
            this._lastRenderSignature = "";
            this._render();
            void this._refreshClipsFromMediaSource(targetEntity);
          }
          return;
        }
        const active = returnTarget instanceof HTMLElement ? returnTarget : this.shadowRoot?.activeElement;
        const returnAction = active instanceof HTMLElement ? String(active.dataset?.cameraAction || "") : "";
        const returnEntity = active instanceof HTMLElement ? String(active.dataset?.cameraEntity || "") : "";
        this._expandedReturnFocus = () => {
          const candidates = returnAction === "camera-tap" ? Array.from(this.shadowRoot?.querySelectorAll('[data-camera-action="camera-tap"]') || []) : Array.from(this.shadowRoot?.querySelectorAll('[data-camera-action="body"]') || []);
          const target = returnEntity ? candidates.find((element) => element instanceof HTMLElement && element.dataset.cameraEntity === returnEntity) : candidates[0];
          if (target instanceof HTMLElement) target.focus({ preventScroll: true });
        };
        this._expandedEntityId = targetEntity;
        this._selectedClipId = "";
        this._selectedClipUrl = "";
        this._selectedClipLoading = false;
        this._clipFilterType = "all";
        this._expandedOpen = true;
        this._lastRenderSignature = "";
        this._render();
        this._emitOverlayChange(true);
        void this._refreshClipsFromMediaSource(targetEntity);
      }
      _closeExpanded() {
        if (!this._expandedOpen) {
          return;
        }
        this._expandedOpen = false;
        this._expandedEntityId = "";
        this._selectedClipId = "";
        this._selectedClipUrl = "";
        this._selectedClipLoading = false;
        this._clipResolveGeneration += 1;
        this._expandedStreamMountId += 1;
        this._cancelStreamRetries();
        this._disposeExpandedStream();
        this._teardownExpandedPortal();
        this._lastRenderSignature = "";
        this._render();
        this._emitOverlayChange(false);
      }
      _emitOverlayChange(open) {
        this.dispatchEvent(new CustomEvent("nodalia-overlay-change", {
          bubbles: true,
          composed: true,
          detail: { open: Boolean(open), source: "camera" }
        }));
      }
      _teardownExpandedPortal() {
        const portal = this._expandedPortal;
        this._expandedPortal = null;
        if (!(portal instanceof HTMLElement)) {
          return;
        }
        portal.shadowRoot?.querySelectorAll("video").forEach((video) => {
          try {
            video.pause();
            video.removeAttribute("src");
            video.load();
          } catch (_error) {
          }
        });
        portal.shadowRoot?.removeEventListener("click", this._onShadowClick);
        portal.shadowRoot?.removeEventListener("keydown", this._onShadowKeyDown);
        portal.remove();
      }
      _shouldPortalExpanded() {
        const inSummary = (node) => {
          if (node.closest("nodalia-room-summary-card")) return true;
          const root = node.getRootNode();
          return root instanceof ShadowRoot && root.host instanceof HTMLElement && inSummary(root.host);
        };
        return inSummary(this);
      }
      _syncExpandedPortal() {
        if (!this._expandedOpen || !this.shadowRoot) {
          this._teardownExpandedPortal();
          return;
        }
        if (!this._shouldPortalExpanded()) {
          this._teardownExpandedPortal();
          return;
        }
        const dialog = this.shadowRoot.querySelector(".camera-card__expanded.is-open") || this._expandedPortal?.shadowRoot?.querySelector(".camera-card__expanded.is-open");
        if (!(dialog instanceof HTMLElement)) {
          return;
        }
        if (!(this._expandedPortal instanceof HTMLElement)) {
          const host = document.createElement("div");
          host.setAttribute("data-nodalia-overlay-portal", "camera");
          host.style.cssText = "all:initial;position:fixed;inset:0;z-index:2147483646;";
          const shadow = host.attachShadow({ mode: "open" });
          shadow.addEventListener("click", this._onShadowClick);
          shadow.addEventListener("keydown", this._onShadowKeyDown);
          document.body.appendChild(host);
          this._expandedPortal = host;
        }
        const cardFontVar = this.style.getPropertyValue("--nodalia-font-family") || (typeof getComputedStyle === "function" ? getComputedStyle(this).getPropertyValue("--nodalia-font-family").trim() : "");
        if (cardFontVar) {
          this._expandedPortal.style.setProperty("--nodalia-font-family", cardFontVar);
        } else {
          this._expandedPortal.style.removeProperty("--nodalia-font-family");
        }
        const root = this._expandedPortal.shadowRoot;
        if (!root) {
          return;
        }
        let style = root.querySelector("style[data-camera-expanded-style]");
        const sourceStyle = this.shadowRoot.querySelector("style");
        if (!(style instanceof HTMLStyleElement)) {
          style = document.createElement("style");
          style.setAttribute("data-camera-expanded-style", "");
          root.prepend(style);
        }
        if (sourceStyle && style.textContent !== sourceStyle.textContent) {
          style.textContent = sourceStyle.textContent;
        }
        root.querySelectorAll(".camera-card__expanded").forEach((node) => {
          if (node !== dialog) {
            node.remove();
          }
        });
        if (dialog.parentNode !== root) {
          root.appendChild(dialog);
        }
      }
      _onWindowKeyDown(event) {
        if (!this.isConnected || !this._expandedOpen) {
          return;
        }
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          this._closeExpanded();
          return;
        }
        if (this._hasClipTimelineForCamera(this._expandedEntityId)) {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            this._stepClip(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            this._stepClip(1);
          }
        }
      }
      _onShadowClick(event) {
        const path = event.composedPath();
        const button = path.find(cameraActionElement);
        if (!button) {
          return;
        }
        const action = button.dataset.cameraAction;
        if (action === "camera-tap") {
          if (this._suppressNextPrimaryClick) {
            this._suppressNextPrimaryClick = false;
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic();
          this._performCameraTapAction(button.dataset.cameraEntity || this._config?.entity, button);
          return;
        }
        if (action === "switch-expanded") {
          event.preventDefault();
          event.stopPropagation();
          const nextEntity = String(button.dataset.cameraEntity || "").trim();
          if (nextEntity && nextEntity !== this._expandedEntityId) {
            this._triggerHaptic("selection");
            this._openExpanded(nextEntity);
          }
          return;
        }
        if (action === "select-clip") {
          event.preventDefault();
          event.stopPropagation();
          const clipId = String(button.dataset.clipId || "").trim();
          if (clipId) {
            this._triggerHaptic("selection");
            void this._selectClip(clipId);
          }
          return;
        }
        if (action === "return-live") {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("selection");
          this._returnToLive();
          return;
        }
        if (action === "clip-prev") {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("selection");
          this._stepClip(-1);
          return;
        }
        if (action === "clip-next") {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("selection");
          this._stepClip(1);
          return;
        }
        if (action === "clip-filter") {
          event.preventDefault();
          event.stopPropagation();
          const nextFilter = String(button.dataset.clipFilter || "all").trim() || "all";
          if (nextFilter !== this._clipFilterType) {
            this._clipFilterType = nextFilter;
            this._triggerHaptic("selection");
            this._lastRenderSignature = "";
            this._render();
          }
          return;
        }
        if (action === "clip-play-toggle" || action === "clip-skip-back" || action === "clip-skip-forward" || action === "clip-mute" || action === "clip-rate") {
          event.preventDefault();
          event.stopPropagation();
          this._handleClipControlAction(action);
          return;
        }
        if (action === "close-expanded") {
          event.preventDefault();
          event.stopPropagation();
          this._closeExpanded();
          return;
        }
        if (action === "body") {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic();
          this._performTapAction(button);
        }
      }
      _onShadowKeyDown(event) {
        if (window.NodaliaUtils?.isKeyboardActivationEvent?.(event) !== true) {
          return;
        }
        this._onShadowClick(event);
      }
      _renderEmptyState() {
        return `
      <ha-card class="camera-card camera-card--empty">
        <div class="camera-card__empty-title">${escapeHtml(this._cameraUi("emptyTitle", "Nodalia Camera Card"))}</div>
        <div class="camera-card__empty-text">${escapeHtml(this._cameraUi("emptyBody", "Set `entity` to show this card."))}</div>
      </ha-card>
    `;
      }
      _renderPreviewMarkup(state, imageUrl, layout, entityId = this._config.entity) {
        const unavailable = isUnavailableState(state);
        const imageFailed = imageUrl && this._failedImageUrls.has(imageUrl);
        const showImage = Boolean(imageUrl) && !unavailable && !imageFailed;
        const placeholderLabel = unavailable ? this._cameraUi("cameraUnavailable", "Camera unavailable") : this._cameraUi("openCamera", "Open camera");
        const title = this._getTitle(state, entityId);
        const previewAge = this._config?.show_preview_age === false ? "" : this._formatPreviewAge(state);
        const previewTapAction = normalizeTextKey(this._getCameraTapAction(entityId).tap_action || "toggle");
        const previewActionLabel = previewTapAction === "toggle" ? this._cameraUi("openCamera", "Open camera") : title;
        const activeDetector = this._getActiveDetectorForCamera(entityId);
        const activeDetectorMeta = activeDetector ? getCameraEventTypeMeta(activeDetector.event_type) : null;
        const activeDetectorLabel = activeDetector ? this._getEventTypeLabel(activeDetector.event_type, activeDetector.label) : "";
        return `
      <div class="camera-card__preview ${layout === "compact" ? "camera-card__preview--compact" : ""} ${layout === "security" ? "camera-card__preview--security" : ""}">
        ${showImage ? `<img class="camera-card__image" src="${escapeHtml(imageUrl)}" alt="${escapeHtml(title)}" loading="lazy" data-camera-image="true" data-camera-entity="${escapeHtml(entityId)}" />` : `<div class="camera-card__placeholder" aria-hidden="true">
              <ha-icon icon="mdi:cctv"></ha-icon>
              <span>${escapeHtml(placeholderLabel)}</span>
            </div>`}
        <div class="camera-card__overlay"></div>
        ${activeDetectorMeta ? `
          <span class="camera-card__clip-overlay-badge camera-card__clip-overlay-badge--live-alert" style="--event-color:${escapeHtml(activeDetectorMeta.color)};" data-camera-active-detector>
            <span class="camera-card__clip-overlay-dot" aria-hidden="true"><ha-icon icon="${escapeHtml(activeDetectorMeta.icon)}"></ha-icon></span>
            <span>${escapeHtml(activeDetectorLabel)}</span>
          </span>
        ` : ""}
        ${showImage && previewAge ? `<span
          class="camera-card__preview-age"
          data-camera-preview-age
          data-camera-entity="${escapeHtml(entityId)}"
          aria-label="${escapeHtml(this._cameraUi("lastUpdated", "Last updated {time}", { time: previewAge }))}"
        >${escapeHtml(previewAge)}</span>` : ""}
        <button
          type="button"
          class="camera-card__preview-open"
          data-camera-action="camera-tap" data-nodalia-focus="card"
          data-camera-entity="${escapeHtml(entityId)}"
          aria-label="${escapeHtml(previewActionLabel)}"
        ></button>
      </div>
    `;
      }
      _renderMosaicMarkup(cameraIds, layout) {
        const count = cameraIds.length;
        const mosaicClass = count === 2 ? "camera-card__mosaic--two" : count === 3 ? "camera-card__mosaic--three" : count >= 4 ? "camera-card__mosaic--four" : "camera-card__mosaic--one";
        const cells = cameraIds.map((entityId, index) => {
          const state = this._getState(entityId);
          const imageUrl = this._getCameraImageUrl(state, entityId);
          const cellTitle = this._getTitle(state, entityId);
          const cellStateLabel = index === 0 && this._config?.show_state !== false ? this._translateState(state) : "";
          const area = count === 3 ? index === 0 ? "main" : index === 1 ? "top" : "bottom" : count === 4 ? index === 0 ? "a" : index === 1 ? "b" : index === 2 ? "c" : "d" : "";
          return `
        <div class="camera-card__mosaic-cell ${area ? `camera-card__mosaic-cell--${area}` : ""}" data-camera-entity="${escapeHtml(entityId)}">
          ${this._renderPreviewMarkup(state, imageUrl, layout, entityId)}
          ${count > 1 && cellStateLabel ? `<span class="camera-card__mosaic-live"><span class="camera-card__mosaic-live-dot" aria-hidden="true"></span>${escapeHtml(cellStateLabel)}</span>` : ""}
          ${count > 1 && this._config?.show_name !== false ? `<span class="camera-card__mosaic-label">${escapeHtml(cellTitle)}</span>` : ""}
        </div>
      `;
        }).join("");
        return `<div class="camera-card__mosaic ${mosaicClass}">${cells}</div>`;
      }
      _expandedRoot() {
        if (this._expandedPortal?.shadowRoot) {
          return this._expandedPortal.shadowRoot;
        }
        return this.shadowRoot;
      }
      _getExpandedActionsForCamera(entityId = this._expandedEntityId || this._config?.entity) {
        const cameraActions = Array.isArray(this._config?.camera_actions) ? this._config.camera_actions : [];
        const actions = cameraActions.filter((action) => action.camera === entityId);
        if (actions.length || entityId !== this._getCameraIds()[0]) {
          return actions;
        }
        return Array.isArray(this._config?.expanded_actions) ? this._config.expanded_actions : [];
      }
      _getCameraStreamConfig(entityId = this._expandedEntityId || this._config?.entity) {
        const configured = (this._config?.camera_streams || []).find((item) => item?.camera === entityId);
        return configured || {
          camera: entityId,
          provider: "home_assistant",
          client_id: "frigate",
          base_url: "",
          stream: cameraStreamName(entityId),
          mode: "auto",
          url: "",
          muted: true,
          controls: false
        };
      }
      _prefetchGo2rtcSources() {
        if (!this._hass || !this._config) {
          return;
        }
        const streamConfigs = (this._config.camera_streams || []).filter((streamConfig) => streamConfig?.provider === "frigate_go2rtc");
        const signature = JSON.stringify(streamConfigs.map((streamConfig) => [
          streamConfig.client_id,
          streamConfig.stream
        ]));
        if (!streamConfigs.length || signature === this._go2rtcPrefetchSignature) {
          return;
        }
        this._go2rtcPrefetchSignature = signature;
        const generation = ++this._prefetchGeneration;
        const hass = this._hass;
        void Promise.allSettled(streamConfigs.map((streamConfig) => resolveGo2rtcPlayerSource(hass, streamConfig))).then((results) => {
          if (generation === this._prefetchGeneration && this._go2rtcPrefetchSignature === signature && results.some((result) => result.status === "rejected" || !result.value)) {
            this._go2rtcPrefetchSignature = "";
          }
        });
      }
      _updateExpandedStreamState() {
        const node = this._expandedStreamNode;
        if (!node || !this._hass) {
          return;
        }
        if (node.localName === "ha-camera-stream") {
          Object.assign(node, { hass: this._hass, stateObj: this._getState(this._expandedEntityId) });
        } else if (node.localName !== "nodalia-go2rtc-player") {
          Object.assign(node, { hass: this._hass });
        }
      }
      _disposeExpandedStream() {
        const node = this._expandedStreamNode;
        if (node && "disconnect" in node && typeof node.disconnect === "function") node.disconnect();
        this._expandedStreamNode = null;
      }
      _setExpandedStreamStatus(state, detail = "") {
        const root = this._expandedRoot();
        if (!root) {
          return;
        }
        const status = root.querySelector("[data-camera-stream-status]");
        const host = root.querySelector("[data-camera-expanded-stream]");
        if (!(status instanceof HTMLElement) || !(host instanceof HTMLElement)) {
          return;
        }
        const errorIcon = status.querySelector("[data-camera-stream-error-icon]");
        const label = status.querySelector("[data-camera-stream-status-label]");
        const loaded = state === "loaded";
        status.hidden = loaded;
        host.classList.toggle("is-loaded", loaded);
        status.classList.toggle("is-error", state === "error");
        if (errorIcon instanceof HTMLElement) {
          errorIcon.hidden = state !== "error";
        }
        if (label) {
          label.textContent = state === "error" ? this._cameraUi("liveUnavailable", "Live stream unavailable") : this._cameraUi("connectingLive", "Connecting live stream");
        }
        status.title = detail;
      }
      async _mountExpandedStream() {
        const root = this._expandedRoot();
        if (!root || !this._expandedOpen) {
          return;
        }
        const host = root.querySelector("[data-camera-expanded-stream]");
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const entityId = this._expandedEntityId || this._config?.entity;
        const streamConfig = this._getCameraStreamConfig(entityId);
        const nativeGo2rtc = streamConfig.provider === "frigate_go2rtc" || streamConfig.provider === "go2rtc";
        if (streamConfig.provider !== "home_assistant" && !nativeGo2rtc) {
          return;
        }
        const mountId = ++this._expandedStreamMountId;
        const hass = this._hass;
        this._cancelStreamRetries();
        this._disposeExpandedStream();
        const current = () => mountId === this._expandedStreamMountId && this.isConnected && this._expandedOpen && host.isConnected;
        if (nativeGo2rtc) {
          this._setExpandedStreamStatus("loading");
          const node = document.createElement("nodalia-go2rtc-player");
          if (!isGo2rtcPlayer(node)) {
            this._setExpandedStreamStatus("error", "The native go2rtc player is not registered");
            return;
          }
          const player = node;
          try {
            player.classList.add("camera-card__expanded-go2rtc");
            const playbackMode = streamConfig.provider === "frigate_go2rtc" && streamConfig.mode === "auto" ? "auto-mse" : streamConfig.mode;
            player.configure({
              source: "",
              mode: playbackMode,
              muted: streamConfig.muted,
              controls: streamConfig.controls
            });
            host.replaceChildren(player);
            this._expandedStreamNode = player;
            if (streamConfig.muted === false) {
              player.primeAudioFromUserGesture?.();
            }
            const sourceConfig = {
              ...streamConfig,
              stream: streamConfig.stream || cameraStreamName(entityId)
            };
            let source;
            try {
              source = await resolveGo2rtcPlayerSource(hass, sourceConfig);
            } catch (_firstError) {
              if (!current()) {
                player.disconnect?.();
                return;
              }
              await this._waitForStreamRetry();
              if (!current()) {
                player.disconnect?.();
                return;
              }
              source = await resolveGo2rtcPlayerSource(hass, sourceConfig);
            }
            if (!current()) {
              player.disconnect?.();
              return;
            }
            if (!source) {
              throw new Error("No usable go2rtc WebSocket endpoint was resolved");
            }
            player.addEventListener("nodalia-go2rtc-loaded", () => {
              if (!current()) {
                return;
              }
              this._setExpandedStreamStatus("loaded");
              const poster = this._expandedRoot()?.querySelector('[data-camera-poster="true"]');
              if (poster instanceof HTMLElement) {
                poster.hidden = true;
              }
            }, { once: true });
            player.addEventListener("nodalia-go2rtc-state", (event) => {
              const detail = event instanceof CustomEvent ? event.detail : null;
              if (!isObject(detail)) return;
              if (current() && (detail.state === "connecting" || detail.state === "retrying")) {
                this._setExpandedStreamStatus("loading", String(detail.message ?? ""));
              }
            });
            player.addEventListener("nodalia-go2rtc-error", (event) => {
              const detail = event instanceof CustomEvent ? event.detail : null;
              if (!current()) {
                return;
              }
              this._setExpandedStreamStatus("error", isObject(detail) ? String(detail.message || "go2rtc error") : "go2rtc error");
            });
            player.configure({
              source,
              mode: playbackMode,
              muted: streamConfig.muted,
              controls: streamConfig.controls
            });
          } catch (error) {
            player.disconnect?.();
            if (!current()) return;
            this._setExpandedStreamStatus("error", error instanceof Error ? error.message : String(error));
            console.warn("[nodalia-camera-card] Unable to start the go2rtc stream", error);
          }
          return;
        }
        const mountNativeStream = () => {
          if (!current()) {
            return false;
          }
          const stream = document.createElement("ha-camera-stream");
          Object.assign(stream, {
            hass: this._hass,
            stateObj: this._getState(entityId),
            controls: streamConfig.controls === true,
            muted: streamConfig.muted !== false,
            fitMode: "contain",
            aspectRatio: "16:9"
          });
          host.replaceChildren(stream);
          this._expandedStreamNode = stream;
          return true;
        };
        if (customElements.get("ha-camera-stream")) {
          mountNativeStream();
          return;
        }
        try {
          const helpers = await window.loadCardHelpers?.();
          if (!current()) {
            return;
          }
          if (customElements.get("ha-camera-stream") && mountNativeStream()) {
            return;
          }
          if (typeof helpers?.createCardElement !== "function") {
            return;
          }
          const fallback = await helpers.createCardElement({
            type: "picture-entity",
            entity: entityId,
            camera_view: "live",
            show_name: false,
            show_state: false,
            fit_mode: "contain"
          });
          if (!current()) {
            return;
          }
          Object.assign(fallback, { hass: this._hass });
          fallback.classList.add("camera-card__expanded-native-fallback");
          host.replaceChildren(fallback);
          this._expandedStreamNode = fallback;
        } catch (_error) {
        }
      }
      _expandedCardTag(entityId) {
        const domain = String(entityId || "").split(".")[0];
        const tags = {
          light: "nodalia-light-card",
          fan: "nodalia-fan-card",
          humidifier: "nodalia-humidifier-card",
          vacuum: "nodalia-vacuum-card",
          cover: "nodalia-cover-card",
          climate: "nodalia-climate-card",
          lock: "nodalia-lock-card"
        };
        return tags[domain || ""] || "nodalia-entity-card";
      }
      _expandedCardConfig(action) {
        const domain = String(action.entity || "").split(".")[0];
        const security = cloneConfigValue(this._config?.security || DEFAULT_CONFIG.security);
        if (action.tap_action === "service" && action.tap_service) {
          security.allowed_services = Array.from(/* @__PURE__ */ new Set([
            ...Array.isArray(security.allowed_services) ? security.allowed_services : [],
            action.tap_service
          ]));
        }
        const config = {
          entity: action.entity,
          tap_action: action.tap_action || "toggle",
          tap_new_tab: action.tap_new_tab === true,
          security,
          haptics: cloneConfigValue(this._config?.haptics || DEFAULT_CONFIG.haptics),
          animations: {
            ...cloneConfigValue(isObject(this._config.animations) ? this._config.animations : DEFAULT_CONFIG.animations),
            content_duration: 0,
            panel_duration: 0
          },
          compact_layout_mode: domain === "switch" || domain === "input_boolean" ? "always" : "never"
        };
        ["name", "icon", "tap_service", "tap_service_data", "tap_service_target", "tap_url", "navigation_path"].forEach((key) => {
          if (action[key]) {
            config[key] = (key === "tap_service_data" || key === "tap_service_target") && isObject(action[key]) ? JSON.stringify(action[key]) : cloneConfigValue(action[key]);
          }
        });
        if (action.icon_color) {
          config.styles = {
            icon: {
              color: action.icon_color,
              on_color: action.icon_color,
              off_color: action.icon_color
            }
          };
        }
        if (domain === "light") {
          Object.assign(config, {
            auto_expand: true,
            show_brightness: true,
            show_slider_mode_buttons: true,
            show_color_controls: true,
            show_temperature_controls: true,
            show_quick_brightness: false,
            show_quick_color_presets: false,
            show_quick_temperature_presets: false,
            icon_tap_action: action.tap_action || "toggle"
          });
        } else if (domain === "fan") {
          Object.assign(config, {
            show_slider: true,
            show_preset_modes: true,
            show_oscillation: true,
            icon_tap_action: action.tap_action || "toggle"
          });
        } else if (domain === "humidifier") {
          Object.assign(config, {
            show_slider: true,
            show_mode_button: true,
            show_fan_mode_button: true,
            icon_tap_action: action.tap_action || "toggle"
          });
        } else if (domain === "vacuum") {
          Object.assign(config, {
            show_mode_controls: true,
            show_fan_presets: true,
            show_return_to_base: true,
            show_stop: true,
            show_locate: true
          });
        } else if (domain === "lock") {
          Object.assign(config, {
            layout: "compact",
            show_name: config.name !== void 0,
            show_state: true
          });
        } else if (domain === "switch" || domain === "input_boolean") {
          config.grid_options = {
            columns: 3,
            rows: 1
          };
        }
        return config;
      }
      _updateExpandedCardsHass() {
        for (const card of this._expandedCardCache.values()) {
          if (this._hass) {
            card.hass = this._hass;
          }
        }
      }
      _mountExpandedCards() {
        const root = this._expandedRoot();
        if (!root || !this._expandedOpen) {
          return;
        }
        const entityId = this._expandedEntityId || this._config?.entity;
        const actions = this._getExpandedActionsForCamera(entityId);
        const validKeys = /* @__PURE__ */ new Set();
        root.querySelectorAll("[data-camera-expanded-card]").forEach((host) => {
          if (!(host instanceof HTMLElement)) {
            return;
          }
          const index = Number(host.dataset.actionIndex);
          const action = actions[index];
          if (!action?.entity) {
            return;
          }
          const tagName = this._expandedCardTag(action.entity);
          const cacheKey = `${entityId}:${index}:${tagName}:${action.entity}`;
          validKeys.add(cacheKey);
          let card = this._expandedCardCache.get(cacheKey);
          if (!card) {
            const node = document.createElement(tagName);
            if (!isLovelaceEditorElement(node)) return;
            card = node;
            this._expandedCardCache.set(cacheKey, card);
          }
          if (card.parentElement !== host) {
            host.replaceChildren(card);
          }
          const cardConfig = this._expandedCardConfig(action);
          const signature = JSON.stringify(cardConfig);
          if (this._expandedCardConfigSignatures.get(card) !== signature) {
            card.setConfig(cardConfig);
            this._expandedCardConfigSignatures.set(card, signature);
          }
          if (this._hass) {
            card.hass = this._hass;
          }
        });
        for (const [key, card] of this._expandedCardCache) {
          if (!validKeys.has(key)) {
            card.remove();
            this._expandedCardCache.delete(key);
          }
        }
      }
      _getDetectorsForCamera(cameraEntityId = this._expandedEntityId || this._config?.entity) {
        const detectors = Array.isArray(this._config?.camera_detectors) ? this._config.camera_detectors : [];
        const primary = this._getCameraIds()[0] || "";
        return detectors.filter((item) => item.entity && (item.camera === cameraEntityId || !item.camera && cameraEntityId === primary));
      }
      _getActiveDetectorForCamera(cameraEntityId) {
        const detectors = this._getDetectorsForCamera(cameraEntityId);
        for (const detector of detectors) {
          if (isDetectorStateActive(this._hass?.states?.[detector.entity])) {
            return detector;
          }
        }
        return null;
      }
      _getEventTypeLabel(eventType, customLabel = "") {
        if (customLabel) return customLabel;
        const meta = getCameraEventTypeMeta(eventType);
        return this._cameraUi(`eventType_${meta.type}`, meta.fallbackLabel);
      }
      _evaluateDetectors(hass, allowTrigger) {
        const detectors = Array.isArray(this._config?.camera_detectors) ? this._config.camera_detectors : [];
        if (!detectors.length || !hass) {
          return false;
        }
        const recording = this._config.event_recording;
        let triggeredAny = false;
        const now = Date.now();
        for (const detector of detectors) {
          if (!detector.entity || !detector.camera) continue;
          const key = `${detector.camera}|${detector.entity}`;
          const active = isDetectorStateActive(hass.states?.[detector.entity]);
          const hadPrev = this._detectorPrevActive.has(key);
          const wasActive = this._detectorPrevActive.get(key) === true;
          this._detectorPrevActive.set(key, active);
          if (!allowTrigger || !hadPrev || !active || wasActive) {
            continue;
          }
          const cooldownMs = Math.max(5, recording.cooldown) * 1e3;
          const lastTrigger = this._lastRecordTriggerAt.get(detector.camera) || 0;
          if (now - lastTrigger < cooldownMs) {
            continue;
          }
          this._lastRecordTriggerAt.set(detector.camera, now);
          triggeredAny = true;
          const target = buildClipRecordTarget(detector.camera, detector.event_type, recording, now);
          const camState = hass.states?.[detector.camera] || null;
          const thumbnailUrl = this._getCameraImageUrl(camState, detector.camera);
          const clip = {
            id: target.mediaContentId,
            camera: detector.camera,
            detectorEntity: detector.entity,
            eventType: detector.event_type,
            label: detector.label,
            timestampMs: now,
            durationSec: recording.duration,
            filename: target.basename,
            mediaContentId: target.mediaContentId,
            thumbnailUrl,
            source: "recorded"
          };
          const saved = saveLocalCameraClip(clip, recording.max_clips);
          const existing = this._clipsByCamera.get(detector.camera) || [];
          this._clipsByCamera.set(detector.camera, mergeCameraClips(saved, existing, recording.max_clips));
          if (recording.enabled && recording.auto_record !== false) {
            void invokeHassService(this, hass, "camera", "record", {
              entity_id: detector.camera,
              filename: target.filename,
              duration: recording.duration,
              lookback: recording.lookback
            });
          }
        }
        return triggeredAny;
      }
      _getClipsForCamera(cameraEntityId) {
        const recording = this._config.event_recording;
        const cached = this._clipsByCamera.get(cameraEntityId) || [];
        const local = loadLocalCameraClips(cameraEntityId);
        const merged = mergeCameraClips(cached, local, recording.max_clips);
        if (merged.length !== cached.length) {
          this._clipsByCamera.set(cameraEntityId, merged);
        }
        return merged;
      }
      _hasClipTimelineForCamera(cameraEntityId) {
        if (!cameraEntityId) return false;
        if (this._config?.event_recording?.enabled === true) return true;
        if (this._getDetectorsForCamera(cameraEntityId).length > 0) return true;
        return this._getClipsForCamera(cameraEntityId).length > 0;
      }
      async _refreshClipsFromMediaSource(cameraEntityId) {
        if (!cameraEntityId || !this._hass || !this._hasClipTimelineForCamera(cameraEntityId)) {
          return;
        }
        const generation = ++this._clipBrowseGeneration;
        const context = this._contextGeneration;
        const recording = this._config.event_recording;
        const remote = await browseCameraClipsFromHass(this._hass, cameraEntityId, recording);
        if (generation !== this._clipBrowseGeneration || context !== this._contextGeneration || !remote.length) {
          return;
        }
        const local = loadLocalCameraClips(cameraEntityId);
        const merged = mergeCameraClips(local, remote, recording.max_clips);
        this._clipsByCamera.set(cameraEntityId, merged);
        if (this._expandedOpen && this._expandedEntityId === cameraEntityId) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      async _selectClip(clipId) {
        const clips = this._getClipsForCamera(this._expandedEntityId);
        const clip = clips.find((item) => item.id === clipId);
        if (!clip) return;
        this._selectedClipId = clip.id;
        this._selectedClipUrl = "";
        this._selectedClipLoading = true;
        this._expandedStreamMountId += 1;
        this._cancelStreamRetries();
        this._disposeExpandedStream();
        const generation = ++this._clipResolveGeneration;
        const context = this._contextGeneration;
        this._lastRenderSignature = "";
        this._render();
        const resolved = await resolveCameraClipUrl(this._hass, clip.mediaContentId);
        if (generation !== this._clipResolveGeneration || context !== this._contextGeneration || this._selectedClipId !== clip.id) {
          return;
        }
        this._selectedClipUrl = resolved;
        this._selectedClipLoading = false;
        this._lastRenderSignature = "";
        this._render();
      }
      _returnToLive() {
        if (!this._selectedClipId) return;
        this._selectedClipId = "";
        this._selectedClipUrl = "";
        this._selectedClipLoading = false;
        this._clipResolveGeneration += 1;
        this._lastRenderSignature = "";
        this._render();
      }
      _stepClip(delta) {
        const clips = this._getFilteredClipsForCamera(this._expandedEntityId);
        if (!clips.length) return;
        if (!this._selectedClipId) {
          const target = delta < 0 ? clips[clips.length - 1] : clips[0];
          if (target) void this._selectClip(target.id);
          return;
        }
        const index = clips.findIndex((item) => item.id === this._selectedClipId);
        if (index === -1) {
          const target = clips[clips.length - 1];
          if (target) void this._selectClip(target.id);
          return;
        }
        const nextIndex = index + delta;
        if (nextIndex >= clips.length) {
          this._returnToLive();
          return;
        }
        if (nextIndex < 0) return;
        const nextClip = clips[nextIndex];
        if (nextClip) void this._selectClip(nextClip.id);
      }
      _getFilteredClipsForCamera(cameraEntityId) {
        const clips = this._getClipsForCamera(cameraEntityId);
        if (!this._clipFilterType || this._clipFilterType === "all") return clips;
        return clips.filter((clip) => clip.eventType === this._clipFilterType);
      }
      _handleClipControlAction(action) {
        const root = this._expandedRoot();
        const video = root?.querySelector("[data-camera-clip-video]");
        if (!video) return;
        if (action === "clip-play-toggle") {
          if (video.paused) void video.play().catch(() => {
          });
          else video.pause();
          return;
        }
        if (action === "clip-skip-back") {
          video.currentTime = Math.max(0, (video.currentTime || 0) - 10);
          return;
        }
        if (action === "clip-skip-forward") {
          const maxTime = Number.isFinite(video.duration) ? video.duration : (video.currentTime || 0) + 10;
          video.currentTime = Math.min(maxTime, (video.currentTime || 0) + 10);
          return;
        }
        if (action === "clip-mute") {
          this._clipMuted = !video.muted;
          video.muted = this._clipMuted;
          const muteIcon = root?.querySelector('[data-camera-action="clip-mute"] ha-icon');
          muteIcon?.setAttribute("icon", video.muted ? "mdi:volume-off" : "mdi:volume-high");
          return;
        }
        if (action === "clip-rate") {
          this._clipPlaybackRate = this._clipPlaybackRate === 1 ? 2 : 1;
          video.playbackRate = this._clipPlaybackRate;
          const rateBtn = root?.querySelector('[data-camera-action="clip-rate"]');
          if (rateBtn) rateBtn.textContent = `${this._clipPlaybackRate}×`;
        }
      }
      _bindClipVideoControls() {
        const root = this._expandedRoot();
        const video = root?.querySelector("[data-camera-clip-video]");
        if (!video) return;
        video.muted = this._clipMuted;
        video.playbackRate = this._clipPlaybackRate;
        const range = root?.querySelector("[data-camera-clip-range]");
        const currentLabel = root?.querySelector("[data-camera-clip-current]");
        const durationLabel = root?.querySelector("[data-camera-clip-duration]");
        const playIcon = root?.querySelector('[data-camera-action="clip-play-toggle"] ha-icon');
        const fmt = (sec) => {
          const s = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
          return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
        };
        const sync = () => {
          const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
          if (currentLabel) currentLabel.textContent = fmt(video.currentTime || 0);
          if (durationLabel && dur > 0) durationLabel.textContent = fmt(dur);
          if (range && dur > 0) range.value = String(Math.round((video.currentTime || 0) / dur * 100));
          if (playIcon) playIcon.setAttribute("icon", video.paused ? "mdi:play" : "mdi:pause");
        };
        video.addEventListener("timeupdate", sync);
        video.addEventListener("loadedmetadata", sync);
        video.addEventListener("play", sync);
        video.addEventListener("pause", sync);
        range?.addEventListener("input", () => {
          if (Number.isFinite(video.duration) && video.duration > 0) {
            video.currentTime = Number(range.value) / 100 * video.duration;
          }
        });
        sync();
      }
      _formatClipTime(tsMs) {
        try {
          const locale = this._hass?.locale?.language || this._hass?.language || void 0;
          return getDateTimeFormatter(locale, { hour: "2-digit", minute: "2-digit" }).format(new Date(tsMs));
        } catch (_error) {
          const d = new Date(tsMs);
          return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
        }
      }
      _renderClipStageMarkup(clip, fallbackPosterUrl) {
        const meta = getCameraEventTypeMeta(clip.eventType);
        const label = this._getEventTypeLabel(clip.eventType, clip.label);
        const timeLabel = this._formatClipTime(clip.timestampMs);
        const poster = clip.thumbnailUrl || fallbackPosterUrl;
        const durationText = `0:${String(Math.min(59, Math.max(1, Math.round(clip.durationSec)))).padStart(2, "0")}`;
        return `
      <div class="camera-card__clip-stage" data-camera-clip-stage="${escapeHtml(clip.id)}">
        <span class="camera-card__clip-overlay-badge" style="--event-color:${escapeHtml(meta.color)};">
          <span class="camera-card__clip-overlay-dot" aria-hidden="true"><ha-icon icon="${escapeHtml(meta.icon)}"></ha-icon></span>
          <span>${escapeHtml(label)} · ${escapeHtml(timeLabel)}</span>
        </span>
        ${this._selectedClipUrl ? `
            <video
              class="camera-card__clip-video"
              data-camera-clip-video
              src="${escapeHtml(this._selectedClipUrl)}"
              ${poster ? `poster="${escapeHtml(poster)}"` : ""}
              autoplay
              playsinline
              ${this._clipMuted ? "muted" : ""}
            ></video>
            <div class="camera-card__clip-controls">
              <button type="button" class="camera-card__clip-btn" data-camera-action="clip-skip-back" aria-label="-10s"><ha-icon icon="mdi:rewind-10"></ha-icon></button>
              <button type="button" class="camera-card__clip-btn" data-camera-action="clip-play-toggle" aria-label="Play/Pause"><ha-icon icon="mdi:pause"></ha-icon></button>
              <button type="button" class="camera-card__clip-btn" data-camera-action="clip-skip-forward" aria-label="+10s"><ha-icon icon="mdi:fast-forward-10"></ha-icon></button>
              <div class="camera-card__clip-scrubber">
                <span class="camera-card__clip-time" data-camera-clip-current>0:00</span>
                <input class="camera-card__clip-range" data-camera-clip-range type="range" min="0" max="100" value="0" aria-label="Clip timeline" />
                <span class="camera-card__clip-time" data-camera-clip-duration>${escapeHtml(durationText)}</span>
              </div>
              <button type="button" class="camera-card__clip-btn" data-camera-action="clip-rate">${this._clipPlaybackRate}×</button>
              <button type="button" class="camera-card__clip-btn" data-camera-action="clip-mute" aria-label="Audio"><ha-icon icon="${this._clipMuted ? "mdi:volume-off" : "mdi:volume-high"}"></ha-icon></button>
            </div>
          ` : `
            <div class="camera-card__clip-fallback">
              ${poster ? `<img src="${escapeHtml(poster)}" alt="${escapeHtml(label)}" />` : `<div class="camera-card__expanded-placeholder"><ha-icon icon="${escapeHtml(meta.icon)}"></ha-icon><span>${escapeHtml(label)}</span></div>`}
            </div>
            <div class="camera-card__stream-status">
              <span class="camera-card__stream-indicator" aria-hidden="true">
                ${this._selectedClipLoading ? `<span class="camera-card__stream-spinner"></span>` : `<ha-icon icon="${escapeHtml(meta.icon)}"></ha-icon>`}
              </span>
              <span>${escapeHtml(this._selectedClipLoading ? this._cameraUi("clipLoading", "Loading clip...") : this._cameraUi("clipSnapshotReady", "Event snapshot · {time}", { time: timeLabel }))}</span>
            </div>
          `}
      </div>
    `;
      }
      _renderClipTimelineMarkup(entityId) {
        if (!this._hasClipTimelineForCamera(entityId)) {
          return "";
        }
        const allClips = this._getClipsForCamera(entityId);
        const detectors = this._getDetectorsForCamera(entityId);
        const visibleTypes = Array.from(/* @__PURE__ */ new Set([
          ...detectors.map((d) => d.event_type),
          ...allClips.map((c) => c.eventType)
        ]));
        const filteredClips = this._getFilteredClipsForCamera(entityId);
        const selectedIndex = this._selectedClipId ? filteredClips.findIndex((item) => item.id === this._selectedClipId) : -1;
        const selectedClip = selectedIndex >= 0 ? filteredClips[selectedIndex] : null;
        const canPrev = filteredClips.length > 0 && (selectedIndex === -1 || selectedIndex > 0);
        const canNext = selectedIndex >= 0 && selectedIndex < filteredClips.length;
        const isLive = !selectedClip;
        const liveText = this._cameraUi("live", "Live");
        const allLabel = this._cameraUi("clipsAll", "All");
        const metaLabel = selectedClip ? `${this._getEventTypeLabel(selectedClip.eventType, selectedClip.label)} · ${this._formatClipTime(selectedClip.timestampMs)} · ${Math.round(selectedClip.durationSec)}s` : filteredClips.length ? this._cameraUi("clipsCount", "{count} clips", { count: String(filteredClips.length) }) : this._cameraUi("clipsWaiting", "Waiting for detection events");
        return `
      <div class="camera-timeline" data-camera-timeline>
        <div class="camera-timeline__top">
          <div class="camera-timeline__filters" role="group" aria-label="${escapeHtml(this._cameraUi("clipsTimeline", "Event timeline"))}">
            ${visibleTypes.length > 1 ? `
              <button type="button" class="camera-timeline__filter${this._clipFilterType === "all" ? " is-active" : ""}" data-camera-action="clip-filter" data-clip-filter="all">${escapeHtml(allLabel)}</button>
              ${visibleTypes.map((type) => {
          const meta = getCameraEventTypeMeta(type);
          const active = this._clipFilterType === type;
          return `<button type="button" class="camera-timeline__filter${active ? " is-active" : ""}" style="--event-color:${escapeHtml(meta.color)};" data-camera-action="clip-filter" data-clip-filter="${escapeHtml(type)}"><ha-icon icon="${escapeHtml(meta.icon)}"></ha-icon><span>${escapeHtml(this._getEventTypeLabel(type))}</span></button>`;
        }).join("")}
            ` : `
              <span class="camera-timeline__filter is-active" style="--event-color:var(--primary-color, #4da3ff);"><ha-icon icon="mdi:history"></ha-icon><span>${escapeHtml(this._cameraUi("clipsTimeline", "Event timeline"))}</span></span>
            `}
          </div>
          <span class="camera-timeline__meta">${escapeHtml(metaLabel)}</span>
        </div>
        <div class="camera-timeline__rail-row">
          <button type="button" class="camera-timeline__nav" data-camera-action="clip-prev" ${canPrev ? "" : "disabled"} aria-label="${escapeHtml(this._cameraUi("clipPrev", "Previous clip"))}">
            <ha-icon icon="mdi:chevron-left"></ha-icon>
          </button>
          <div class="camera-timeline__strip" role="listbox" aria-label="${escapeHtml(this._cameraUi("clipsTimeline", "Event timeline"))}">
            ${filteredClips.length ? filteredClips.map((clip) => {
          const meta = getCameraEventTypeMeta(clip.eventType);
          const isSelected = clip.id === this._selectedClipId;
          const timeStr = this._formatClipTime(clip.timestampMs);
          const eventLabel = this._getEventTypeLabel(clip.eventType, clip.label);
          return `
                  <button
                    type="button"
                    role="option"
                    aria-selected="${isSelected ? "true" : "false"}"
                    class="camera-timeline__event${isSelected ? " is-selected" : ""}"
                    style="--event-color:${escapeHtml(meta.color)};"
                    data-camera-action="select-clip"
                    data-clip-id="${escapeHtml(clip.id)}"
                    title="${escapeHtml(`${eventLabel} · ${timeStr}`)}"
                  >
                    <span class="camera-timeline__event-icon" aria-hidden="true"><ha-icon icon="${escapeHtml(meta.icon)}"></ha-icon></span>
                    <span class="camera-timeline__event-time">${escapeHtml(timeStr)}</span>
                  </button>
                `;
        }).join("") : `<span class="camera-timeline__empty"><ha-icon icon="mdi:motion-sensor"></ha-icon><span>${escapeHtml(this._cameraUi("clipsWaiting", "Waiting for detection events"))}</span></span>`}
          </div>
          <button type="button" class="camera-timeline__nav" data-camera-action="clip-next" ${canNext ? "" : "disabled"} aria-label="${escapeHtml(this._cameraUi("clipNext", "Next clip"))}">
            <ha-icon icon="mdi:chevron-right"></ha-icon>
          </button>
          <button type="button" class="camera-timeline__live-btn${isLive ? " is-live" : ""}" data-camera-action="return-live">
            <span class="camera-card__expanded-live-dot" aria-hidden="true"></span>
            <span>${escapeHtml(liveText)}</span>
          </button>
        </div>
      </div>
    `;
      }
      _renderExpandedActionsMarkup(entityId) {
        const actions = this._getExpandedActionsForCamera(entityId);
        if (!actions.length) {
          return "";
        }
        return `
      <div class="camera-card__expanded-actions">
        ${actions.map((action, index) => `
          <div
            class="camera-card__expanded-card-host"
            data-camera-expanded-card
            data-action-index="${index}"
            data-entity="${escapeHtml(action.entity)}"
          ></div>
        `).join("")}
      </div>
    `;
      }
      _renderExpandedOverlay(state, imageUrl, entityId = this._expandedEntityId || this._config.entity) {
        if (!this._expandedOpen) {
          return "";
        }
        const unavailable = isUnavailableState(state);
        const imageFailed = imageUrl && this._failedImageUrls.has(imageUrl);
        const showImage = Boolean(imageUrl) && !unavailable && !imageFailed;
        const title = this._getTitle(state, entityId);
        const stateLabel = this._translateState(state);
        const isLiveState = normalizeTextKey(state?.state) === "streaming" || normalizeTextKey(state?.state) === "recording";
        const cameraIds = this._getCameraIds();
        const switcherMarkup = cameraIds.length > 1 ? `<div class="camera-card__expanded-switcher" role="tablist" aria-label="${escapeHtml(title)}">
          ${cameraIds.map((camId) => {
          const camState = this._getState(camId);
          const camName = this._getTitle(camState, camId);
          const isActive = camId === entityId;
          return `<button type="button" role="tab" aria-selected="${isActive ? "true" : "false"}" class="camera-card__expanded-switch${isActive ? " is-active" : ""}" data-camera-action="switch-expanded" data-camera-entity="${escapeHtml(camId)}">${escapeHtml(camName)}</button>`;
        }).join("")}
        </div>` : "";
        const streamConfig = this._getCameraStreamConfig(entityId);
        const nativeGo2rtc = streamConfig.provider === "frigate_go2rtc" || streamConfig.provider === "go2rtc";
        const iframeUrl = streamConfig.provider === "iframe" ? sanitizeIframeUrl(streamConfig.url) : "";
        const embeddableStreamUrl = isMixedContentUrl(iframeUrl) ? "" : iframeUrl;
        const selectedClip = this._selectedClipId ? this._getClipsForCamera(entityId).find((item) => item.id === this._selectedClipId) || null : null;
        const activeDetector = this._getActiveDetectorForCamera(entityId);
        const activeDetectorMeta = activeDetector ? getCameraEventTypeMeta(activeDetector.event_type) : null;
        const activeDetectorLabel = activeDetector ? this._getEventTypeLabel(activeDetector.event_type, activeDetector.label) : "";
        return `
      <div class="camera-card__expanded is-open" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
        <button type="button" class="camera-card__expanded-backdrop" data-camera-action="close-expanded" aria-label="${escapeHtml(this._cameraUi("close", "Close"))}"></button>
        <div class="camera-card__expanded-panel">
          <div class="camera-card__expanded-toolbar">
            <div class="camera-card__expanded-lead">
              <span class="camera-card__expanded-icon" aria-hidden="true"><ha-icon icon="mdi:cctv"></ha-icon></span>
              <div class="camera-card__expanded-copy">
                <div class="camera-card__expanded-title">${escapeHtml(title)}</div>
                ${selectedClip ? `<span class="camera-card__expanded-badge">${escapeHtml(`${this._getEventTypeLabel(selectedClip.eventType, selectedClip.label)} · ${this._formatClipTime(selectedClip.timestampMs)}`)}</span>` : stateLabel ? `<span class="camera-card__expanded-badge${isLiveState ? " is-live" : ""}">${isLiveState ? `<span class="camera-card__expanded-live-dot" aria-hidden="true"></span>` : ""}${escapeHtml(stateLabel)}</span>` : ""}
              </div>
            </div>
            <div class="camera-card__expanded-toolbar-right">
              ${switcherMarkup}
              <button type="button" class="camera-card__expanded-close" data-camera-action="close-expanded" aria-label="${escapeHtml(this._cameraUi("close", "Close"))}">
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </div>
          </div>
          <div class="camera-card__expanded-stage">
            ${selectedClip ? this._renderClipStageMarkup(selectedClip, showImage ? imageUrl : "") : `
                ${showImage ? `<img class="camera-card__expanded-poster" src="${escapeHtml(imageUrl)}" alt="${escapeHtml(title)}" data-camera-poster="true" />` : `<div class="camera-card__expanded-placeholder">
                      <ha-icon icon="mdi:cctv"></ha-icon>
                      <span>${escapeHtml(this._cameraUi("cameraUnavailable", "Camera unavailable"))}</span>
                    </div>`}
                ${streamConfig.provider === "home_assistant" || streamConfig.provider === "frigate_go2rtc" || streamConfig.provider === "go2rtc" ? `<div class="camera-card__expanded-stream" data-camera-expanded-stream></div>` : embeddableStreamUrl ? `<iframe class="camera-card__expanded-stream-frame" src="${escapeHtml(embeddableStreamUrl)}" title="${escapeHtml(title)}" allow="autoplay; fullscreen" sandbox="allow-scripts allow-forms allow-presentation allow-popups" loading="eager" referrerpolicy="no-referrer"></iframe>` : ""}
                ${activeDetectorMeta ? `
                  <span class="camera-card__clip-overlay-badge camera-card__clip-overlay-badge--live-alert" style="--event-color:${escapeHtml(activeDetectorMeta.color)};">
                    <span class="camera-card__clip-overlay-dot" aria-hidden="true"><ha-icon icon="${escapeHtml(activeDetectorMeta.icon)}"></ha-icon></span>
                    <span>${escapeHtml(activeDetectorLabel)}</span>
                  </span>
                ` : ""}
                ${nativeGo2rtc ? `
                  <div class="camera-card__stream-status" data-camera-stream-status>
                    <span class="camera-card__stream-indicator" aria-hidden="true">
                      <span class="camera-card__stream-spinner"></span>
                      <ha-icon icon="mdi:alert-circle-outline" data-camera-stream-error-icon hidden></ha-icon>
                    </span>
                    <span data-camera-stream-status-label>${escapeHtml(this._cameraUi("connectingLive", "Connecting live stream"))}</span>
                  </div>
                ` : ""}
              `}
          </div>
          ${this._renderClipTimelineMarkup(entityId)}
          ${this._renderExpandedActionsMarkup(entityId)}
        </div>
      </div>
    `;
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        this._clearPreviewAgeTimer();
        const generation = ++this._viewGeneration;
        const context = this._contextGeneration;
        const currentImage = (node) => node.isConnected && context === this._contextGeneration && generation === this._viewGeneration;
        const config = this._config || {};
        const cameraIds = this._getCameraIds();
        if (!cameraIds.length) {
          this.shadowRoot.innerHTML = window.NodaliaUtils?.renderCardEmptyStateDocument?.(
            this._renderEmptyState(),
            { card: (config || DEFAULT_CONFIG).styles?.card }
          ) ?? this._renderEmptyState();
          return;
        }
        const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
          this._hass,
          cameraIds[0],
          { cardClass: "camera-card" }
        );
        if (entityGuard) {
          this.shadowRoot.innerHTML = entityGuard;
          return;
        }
        const primaryEntity = cameraIds[0];
        const state = this._getState(primaryEntity);
        if (!state && !this._isMosaicLayout()) {
          this.shadowRoot.innerHTML = window.NodaliaUtils?.renderCardEmptyStateDocument?.(
            this._renderEmptyState(),
            { card: (config || DEFAULT_CONFIG).styles?.card }
          ) ?? this._renderEmptyState();
          return;
        }
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const layout = normalizeTextKey(config.layout) || "live";
        const mosaicLayout = this._isMosaicLayout();
        const feedLayout = this._isFeedPresentation();
        const title = this._getTitle(state, primaryEntity);
        const stateLabel = config.show_state !== false ? this._translateState(state) : "";
        const imageUrl = this._getCameraImageUrl(state, primaryEntity);
        const chips = mosaicLayout ? [] : this._getStatusChips(state);
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const unavailable = state ? isUnavailableState(state) : false;
        const securityLayout = layout === "security";
        const configuredAnimations = isObject(config.animations) ? config.animations : {};
        const animations = {
          enabled: configuredAnimations.enabled !== false,
          contentDuration: Number(configuredAnimations.content_duration) || DEFAULT_CONFIG.animations.content_duration,
          buttonBounceDuration: Number(configuredAnimations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration
        };
        const shouldAnimateEntrance = animations.enabled && this._animateContentOnNextRender;
        const overlayStrength = clamp(Number(styles.preview?.overlay_strength) || DEFAULT_CONFIG.styles.preview.overlay_strength, 0.1, 0.8);
        const previewAspect = String(styles.preview?.aspect_ratio || DEFAULT_CONFIG.styles.preview.aspect_ratio);
        const previewMinHeight = String(styles.preview?.min_height || DEFAULT_CONFIG.styles.preview.min_height || "220px");
        const mosaicGap = String(styles.preview?.mosaic_gap ?? DEFAULT_CONFIG.styles.preview.mosaic_gap ?? "0px");
        const chipHeight = escapeHtml(String(styles.chip_height || DEFAULT_CONFIG.styles.chip_height || "24px"));
        const chipFontSize = escapeHtml(String(styles.chip_font_size || DEFAULT_CONFIG.styles.chip_font_size || "11px"));
        const chipPadding = escapeHtml(String(styles.chip_padding || DEFAULT_CONFIG.styles.chip_padding || "0 9px"));
        const effectivePadding = feedLayout ? "0" : styles.card.padding || DEFAULT_CONFIG.styles.card.padding;
        const effectiveGap = feedLayout ? "0" : styles.card.gap || DEFAULT_CONFIG.styles.card.gap;
        const previewRadius = feedLayout ? "0" : escapeHtml(String(styles.preview?.border_radius || DEFAULT_CONFIG.styles.preview.border_radius || "18px"));
        const cardBackground = unavailable ? styles.card.background : securityLayout ? `linear-gradient(180deg, color-mix(in srgb, #ff4d6d 10%, transparent) 0%, transparent 100%), ${styles.card.background}` : styles.card.background;
        const cardBorder = styles.card.border;
        const showHeader = !(mosaicLayout && cameraIds.length > 1) && (config.show_name !== false || Boolean(stateLabel));
        const expandedEntity = this._expandedEntityId || primaryEntity;
        const expandedState = this._getState(expandedEntity);
        const expandedImageUrl = this._getCameraImageUrl(expandedState, expandedEntity);
        const previewMarkup = mosaicLayout ? this._renderMosaicMarkup(cameraIds, layout) : this._renderPreviewMarkup(state, imageUrl, layout, primaryEntity);
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          --camera-card-content-duration: ${animations.enabled ? animations.contentDuration : 0}ms;
          display: block;
          position: relative;
          z-index: ${this._expandedOpen ? "2147483000" : "auto"};
        }

        * { box-sizing: border-box; }

        ha-card {
          background: ${cardBackground};
          border: ${cardBorder};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${styles.card.box_shadow};
          color: var(--primary-text-color);
          isolation: isolate;
          overflow: hidden;
          position: relative;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        ha-card::before {
          background: linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px);
          border-radius: inherit;
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .camera-card__content {
          display: grid;
          gap: ${effectiveGap};
          padding: ${effectivePadding};
          position: relative;
          z-index: 1;
        }

        .camera-card__content--entering {
          animation: camera-card-fade-up calc(var(--camera-card-content-duration) * 0.9) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .camera-card__preview {
          aspect-ratio: ${previewAspect};
          background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          border-radius: ${previewRadius};
          min-height: ${previewMinHeight};
          overflow: hidden;
          position: relative;
        }

        .camera-card--feed .camera-card__preview {
          border-radius: 0;
        }

        /* The feed fills the rounded card edge to edge; its focus frame must follow the card corners. */
        .camera-card--feed .camera-card__preview-open {
          border-radius: ${styles.card.border_radius};
        }

        .camera-card--feed ha-card::before {
          display: none;
        }

        .camera-card--feed .camera-card__overlay {
          opacity: 0.55;
        }

        .camera-card__mosaic {
          display: grid;
          gap: ${mosaicGap};
          min-height: ${previewMinHeight};
          width: 100%;
        }

        .camera-card__mosaic--one {
          grid-template-columns: 1fr;
        }

        .camera-card__mosaic--two {
          grid-template-columns: 1fr 1fr;
        }

        .camera-card__mosaic--three {
          grid-template-areas:
            "main top"
            "main bottom";
          grid-template-columns: 2fr 1fr;
          grid-template-rows: 1fr 1fr;
        }

        .camera-card__mosaic--four {
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr 1fr;
        }

        .camera-card__mosaic-cell {
          min-height: 0;
          overflow: hidden;
          position: relative;
        }

        .camera-card__mosaic-cell .camera-card__preview-age {
          bottom: auto;
          left: auto;
          right: 10px;
          top: 10px;
        }

        .camera-card__mosaic-live {
          align-items: center;
          backdrop-filter: blur(12px) saturate(1.1);
          -webkit-backdrop-filter: blur(12px) saturate(1.1);
          background: rgba(12, 16, 24, 0.56);
          border: 0;
          border-radius: 999px;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 6px 16px rgba(0, 0, 0, 0.24);
          color: #fff;
          display: inline-flex;
          font-size: 11px;
          font-weight: 650;
          gap: 6px;
          left: 10px;
          line-height: 1;
          padding: 5px 10px;
          pointer-events: none;
          position: absolute;
          top: 10px;
          white-space: nowrap;
          z-index: 2;
        }

        .camera-card__mosaic-live-dot {
          background: #ff4d6d;
          border-radius: 999px;
          box-shadow: 0 0 8px rgba(255, 77, 109, 0.72);
          display: inline-block;
          flex: 0 0 auto;
          height: 6px;
          width: 6px;
        }

        .camera-card__mosaic-label {
          backdrop-filter: blur(12px) saturate(1.1);
          -webkit-backdrop-filter: blur(12px) saturate(1.1);
          background: rgba(12, 16, 24, 0.56);
          border: 0;
          border-radius: 999px;
          bottom: 10px;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 6px 16px rgba(0, 0, 0, 0.24);
          color: #fff;
          font-size: 11px;
          font-weight: 650;
          left: 10px;
          line-height: 1;
          max-width: calc(100% - 20px);
          overflow: hidden;
          padding: 5px 10px;
          pointer-events: none;
          position: absolute;
          text-overflow: ellipsis;
          white-space: nowrap;
          z-index: 2;
        }

        .camera-card__mosaic-cell .camera-card__preview {
          aspect-ratio: auto;
          height: 100%;
          min-height: ${mosaicLayout && cameraIds.length > 1 ? "106px" : previewMinHeight};
        }

        .camera-card__mosaic-cell--main { grid-area: main; }
        .camera-card__mosaic-cell--top { grid-area: top; }
        .camera-card__mosaic-cell--bottom { grid-area: bottom; }

        .camera-card__preview--compact {
          aspect-ratio: 4 / 3;
        }

        .camera-card__preview--security {
          box-shadow: inset 0 0 0 1px color-mix(in srgb, #ff4d6d 18%, transparent);
        }

        .camera-card__image,
        .camera-card__placeholder,
        .camera-card__expanded-placeholder,
        .camera-card__overlay,
        .camera-card__preview-open {
          inset: 0;
          position: absolute;
        }

        .camera-card__image {
          height: 100%;
          object-fit: cover;
          width: 100%;
        }

        .camera-card__placeholder,
        .camera-card__expanded-placeholder {
          align-items: center;
          color: color-mix(in srgb, var(--primary-text-color) 72%, transparent);
          display: flex;
          flex-direction: column;
          gap: 8px;
          justify-content: center;
          text-align: center;
        }

        .camera-card__placeholder ha-icon,
        .camera-card__expanded-placeholder ha-icon {
          --mdc-icon-size: 42px;
          opacity: 0.82;
        }

        .camera-card__overlay {
          background: linear-gradient(180deg, rgba(0, 0, 0, ${overlayStrength * 0.35}) 0%, rgba(0, 0, 0, ${overlayStrength}) 100%);
          pointer-events: none;
        }

        .camera-card__preview-age {
          backdrop-filter: blur(12px) saturate(1.08);
          -webkit-backdrop-filter: blur(12px) saturate(1.08);
          background: rgba(0, 0, 0, 0.34);
          border: 0;
          border-radius: 999px;
          bottom: 12px;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 8px 20px rgba(0, 0, 0, 0.24);
          color: #fff;
          font-size: 11.5px;
          font-weight: 650;
          left: 12px;
          line-height: 1;
          max-width: calc(100% - 24px);
          overflow: hidden;
          padding: 6px 10px;
          pointer-events: none;
          position: absolute;
          text-overflow: ellipsis;
          white-space: nowrap;
          z-index: 2;
        }

        .camera-card__preview-open {
          appearance: none;
          background: transparent;
          border: 0;
          border-radius: inherit;
          cursor: pointer;
          margin: 0;
          padding: 0;
          width: 100%;
          z-index: 1;
        }

        .camera-card__header {
          align-items: center;
          cursor: pointer;
          display: flex;
          flex-wrap: wrap;
          gap: 6px 10px;
          justify-content: space-between;
          min-width: 0;
          padding: ${feedLayout ? "12px 16px" : "0"};
        }

        .camera-card__chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding: ${feedLayout ? "0 16px 12px" : "0"};
        }

        .camera-card__chip {
          align-items: center;
          border: 0;
          border-radius: ${chipBorderRadius};
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          display: inline-flex;
          font-size: ${chipFontSize};
          font-weight: 650;
          line-height: 1;
          min-height: ${chipHeight};
          padding: ${chipPadding};
        }

        .camera-card__title {
          font-size: ${styles.title_size};
          font-weight: 700;
          line-height: 1.2;
        }

        .camera-card__state {
          color: var(--secondary-text-color);
          font-size: ${styles.subtitle_size};
        }

        .camera-card__chip--live {
          background: color-mix(in srgb, var(--info-color, #71c0ff) 18%, transparent);
          color: var(--info-color, #71c0ff);
        }

        .camera-card__chip--snapshot {
          background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          color: var(--primary-text-color);
        }

        .camera-card__chip--recording {
          background: color-mix(in srgb, #ff4d6d 18%, transparent);
          color: #ff4d6d;
        }

        .camera-card__chip--offline {
          background: color-mix(in srgb, var(--disabled-text-color, #808080) 16%, transparent);
          color: var(--disabled-text-color, #808080);
        }

        .camera-card__chip--meta {
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          color: var(--secondary-text-color);
          text-transform: none;
        }

        ${camera_expanded_default}
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <ha-card class="camera-card camera-card--${escapeHtml(layout)} ${feedLayout ? "camera-card--feed" : ""}">
        <div class="camera-card__content ${shouldAnimateEntrance ? "camera-card__content--entering" : ""}">
          ${previewMarkup}
          ${showHeader ? `
            <div class="camera-card__header">
              ${config.show_name !== false ? `<div class="camera-card__title">${escapeHtml(title)}</div>` : ""}
              ${stateLabel ? `<div class="camera-card__state">${escapeHtml(stateLabel)}</div>` : ""}
            </div>
          ` : ""}
          ${chips.length ? `
            <div class="camera-card__chips">
              ${chips.map((chip) => `
                <span class="camera-card__chip camera-card__chip--${escapeHtml(chip.tone)}">${escapeHtml(chip.label)}</span>
              `).join("")}
            </div>
          ` : ""}
        </div>
      </ha-card>
      ${this._renderExpandedOverlay(expandedState, expandedImageUrl, expandedEntity)}
    `;
        this.shadowRoot.querySelectorAll('img[data-camera-image="true"]').forEach((node) => {
          if (!(node instanceof HTMLImageElement)) {
            return;
          }
          node.addEventListener("error", () => {
            if (!currentImage(node)) return;
            const src = node.getAttribute("src");
            if (src) {
              this._rememberFailedImageUrl(src);
              this._lastRenderSignature = "";
              this._render();
            }
          }, { once: true });
          node.addEventListener("load", () => {
            if (!currentImage(node)) return;
            const src = node.getAttribute("src");
            if (!src) {
              return;
            }
            this._failedImageUrls.delete(src);
            const parsed = parseCameraProxyAuth(src);
            this._clearFailedCameraToken(parsed.entityId, parsed.accessToken);
          }, { once: true });
        });
        this.shadowRoot.querySelectorAll('img[data-camera-poster="true"]').forEach((node) => {
          if (!(node instanceof HTMLImageElement)) return;
          node.addEventListener("error", () => {
            if (!currentImage(node)) return;
            const src = node.getAttribute("src");
            if (src) {
              this._rememberFailedImageUrl(src);
            }
            node.hidden = true;
          }, { once: true });
        });
        this._syncExpandedPortal();
        this._mountExpandedCards();
        if (this._selectedClipId) {
          this._bindClipVideoControls();
        } else {
          void this._mountExpandedStream();
        }
        const expandedDialog = (this._expandedPortal?.shadowRoot || this.shadowRoot)?.querySelector('.camera-card__expanded[role="dialog"]');
        if (expandedDialog instanceof HTMLElement) {
          window.NodaliaUtils?.bindModalFocus?.(this, expandedDialog, {
            initialFocusSelector: ".camera-card__expanded-close",
            restoreFocus: () => {
              const restore = this._expandedReturnFocus;
              this._expandedReturnFocus = null;
              restore?.();
            }
          });
        } else {
          window.NodaliaUtils?.releaseModalFocus?.(this);
        }
        if (shouldAnimateEntrance) this._animateContentOnNextRender = false;
        this._schedulePreviewAgeRefresh();
      }
    }
    _lazyNodaliaCameraCard = NodaliaCameraCard;
    return NodaliaCameraCard;
  }

  // src/shared/editor-controls.ts
  function isNativeEditorInput(node) {
    return node instanceof HTMLInputElement || node instanceof HTMLSelectElement || node instanceof HTMLTextAreaElement;
  }
  function editorControlValue(event, control) {
    const detail = event instanceof CustomEvent ? event.detail : void 0;
    if (detail && typeof detail === "object" && "value" in detail && typeof detail.value === "string") return detail.value;
    return "value" in control ? control.value : void 0;
  }

  // src/shared/editor-toggle.css
  var editor_toggle_default = ':is(.editor-toggle,.editor-checkbox){align-items:center;column-gap:10px;cursor:pointer;grid-auto-flow:row;grid-template-columns:auto minmax(0,1fr);justify-content:stretch;min-height:40px;padding-top:0;position:relative}:is(.editor-toggle,.editor-checkbox) input{block-size:1px;inline-size:1px;margin:0;opacity:0;pointer-events:none;position:absolute}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:inline-flex;font-size:0;height:22px;line-height:0;position:relative;transition:background 160ms ease,border-color 160ms ease,box-shadow 160ms ease;width:40px}.editor-toggle__switch::before{background:rgba(255,255,255,0.92);border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.24);content:"";height:18px;left:1px;position:absolute;top:1px;transition:transform 160ms ease;width:18px}.editor-toggle__label{min-width:0}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color);border-color:var(--primary-color)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}:is(.editor-toggle,.editor-checkbox) input:focus-visible+.editor-toggle__switch{box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-text-color) 14%,transparent),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}';

  // src/shared/editor-surface.css
  var editor_surface_default = ":host{display:block}*{box-sizing:border-box}.editor{color:var(--primary-text-color);display:grid;gap:14px;overflow-anchor:none;padding:2px 0 8px}.editor-list{display:grid;gap:12px}.editor-grid--stacked,.editor-field--full,.editor-field:has(>.editor-control-host[data-mounted-control]),.editor-field:has(>ha-icon-picker){grid-column:1 / -1}.editor-field ha-icon-picker,.editor-field ha-entity-picker,.editor-field ha-selector,.editor-control-host,.editor-control-host>*,.native-editor-host,.native-editor-host>*{display:block;min-width:0;width:100%}.editor-field__hint,.editor-empty,.empty-note,.editor-empty-note,.empty{color:var(--secondary-text-color);font-size:12px;font-weight:500;line-height:1.45}.editor-section{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 7%,transparent) 0%,transparent 46%),color-mix(in srgb,var(--primary-text-color) 3.6%,var(--ha-card-background, transparent));border:0;border-radius:22px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent),0 8px 22px rgba(0,0,0,0.08);display:grid;gap:14px;padding:18px;position:relative;transition:background 180ms ease,box-shadow 180ms ease}.editor-section__header{display:grid;gap:4px}.editor-section__header:has(>button),.editor-section[data-editor-accordion]>.editor-section__header{align-items:center;display:flex;gap:12px;justify-content:space-between}.editor-section[data-editor-accordion]>.editor-section__header{cursor:pointer;user-select:none}.editor-section__heading{display:grid;flex:1 1 auto;gap:3px;min-width:0}.editor-section__header-controls{align-items:center;display:inline-flex;flex:0 0 auto;gap:8px}.editor-section[data-editor-accordion].is-collapsed{gap:0;padding:14px 18px}.editor-section[data-editor-accordion].is-collapsed:hover{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 11%,transparent) 0%,transparent 48%),color-mix(in srgb,var(--primary-text-color) 5.2%,var(--ha-card-background, transparent))}.editor-section[data-editor-accordion].is-collapsed .editor-section__hint{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;overflow:hidden}.editor-section[data-editor-accordion=auto].is-collapsed>:not(.editor-section__header){display:none!important}.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:editor-section-reveal 200ms cubic-bezier(0.22,1,0.36,1)}@keyframes editor-section-reveal{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:none}}.editor-section__chevron{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 4px 10px rgba(0,0,0,0.10);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;flex:0 0 auto;height:32px;justify-content:center;padding:0;transition:transform 200ms cubic-bezier(0.22,1,0.36,1),background 150ms ease,color 150ms ease;width:32px}.editor-section__chevron:hover{background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--primary-text-color)}.editor-section__chevron svg{display:block;fill:currentColor;height:18px;transition:transform 220ms cubic-bezier(0.22,1,0.36,1);width:18px}.editor-section__chevron[aria-expanded=true]{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 20%,transparent);color:var(--primary-text-color)}.editor-section__chevron[aria-expanded=true] svg{transform:rotate(180deg)}.editor-section__title{color:var(--primary-text-color);font-size:14.5px;font-weight:800;letter-spacing:-0.02em;line-height:1.2}.editor-section__hint{color:var(--secondary-text-color);font-size:12px;line-height:1.45;margin-top:2px;opacity:0.9}.editor-grid{align-items:start;display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.editor-grid--stacked{grid-template-columns:1fr}.editor-field{display:grid;gap:6px;min-width:0}.editor-field>span{color:var(--secondary-text-color);font-size:11.5px;font-weight:700;letter-spacing:0.01em;line-height:1.25}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]),.editor-field select,.editor-field textarea{appearance:none;-webkit-appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 7.5%,transparent);border-radius:14px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.06);color:var(--primary-text-color);font:inherit;font-size:13px;line-height:1.35;min-height:40px;outline:none;padding:9px 13px;transition:border-color 150ms ease,background 150ms ease,box-shadow 150ms ease;width:100%}.editor-field select{background-image:linear-gradient(45deg,transparent 50%,var(--secondary-text-color, currentColor) 50%),linear-gradient(135deg,var(--secondary-text-color, currentColor) 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-repeat:no-repeat;background-size:5px 5px,5px 5px;cursor:pointer;height:40px;padding-right:36px}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):hover,.editor-field select:hover,.editor-field textarea:hover{background-color:color-mix(in srgb,var(--primary-text-color) 6.5%,transparent);border-color:color-mix(in srgb,var(--primary-text-color) 13%,transparent)}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):focus,.editor-field select:focus,.editor-field textarea:focus{background-color:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border-color:color-mix(in srgb,var(--primary-color, #4da3ff) 65%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent)}.editor-field textarea{min-height:78px;resize:vertical}.editor-field textarea[aria-invalid=true]{border-color:color-mix(in srgb,var(--error-color, #ef4444) 75%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--error-color, #ef4444) 16%,transparent)}.editor-field__error{color:var(--error-color, #ef4444);font-size:11.5px;font-weight:600;line-height:1.4}:is(.editor-toggle,.editor-checkbox){align-items:center;background:color-mix(in srgb,var(--primary-text-color) 3.2%,transparent);border-radius:14px;column-gap:12px;cursor:pointer;display:grid;grid-template-columns:40px minmax(0,1fr);min-height:42px;padding:8px 12px;position:relative;transition:background 150ms ease}:is(.editor-toggle,.editor-checkbox):hover{background:color-mix(in srgb,var(--primary-text-color) 5.5%,transparent)}:is(.editor-toggle,.editor-checkbox)>span:not(.editor-toggle__switch){color:var(--primary-text-color);font-size:13px;font-weight:600;line-height:1.3}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent);border:0;box-shadow:inset 0 1px 2px rgba(0,0,0,0.16);flex:0 0 auto;height:22px;width:40px}.editor-toggle__switch::before{background:linear-gradient(180deg,#ffffff 0%,#f1f4f8 100%);box-shadow:0 2px 6px rgba(0,0,0,0.24);height:18px;left:2px;top:2px;width:18px}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color, #4da3ff);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 32%,transparent)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}.editor-section__toggle-button,.editor-section__header button:not(.editor-section__chevron),.editor-section__actions button,.editor-actions button,.editor-card__header button,.editor-action__buttons button,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button,.editor-button{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent),0 5px 14px rgba(0,0,0,0.10);color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:700;gap:6px;justify-content:center;min-height:34px;padding:0 13px;transition:transform 150ms ease,background 150ms ease,box-shadow 150ms ease,color 150ms ease}.editor-section__toggle-button ha-icon,.editor-section__actions button ha-icon,.editor-actions button ha-icon{--mdc-icon-size: 15px}.editor-section__toggle-button:hover:not(:disabled),.editor-section__header button:not(.editor-section__chevron):hover:not(:disabled),.editor-section__actions button:hover:not(:disabled),.editor-actions button:hover:not(:disabled),.editor-card__header button:hover:not(:disabled),.editor-action__buttons button:hover:not(:disabled),:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button:hover:not(:disabled),.editor-button:hover:not(:disabled){background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 8.5%,transparent);transform:translateY(-1px)}:is(.editor-section__actions,.editor-actions,.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button:disabled{cursor:default;opacity:0.45;transform:none}.editor-section__toggle-button[aria-expanded=true],.editor-button--primary{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),linear-gradient(180deg,color-mix(in srgb,var(--primary-color, #4da3ff) 28%,transparent) 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 6px 14px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,rgba(0,0,0,0.10));color:var(--primary-text-color)}.editor-section__header button.danger,.editor-card__header button.danger,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button.danger,.editor-button--danger{background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.16),transparent 58%),color-mix(in srgb,var(--error-color, #ef4444) 15%,transparent);color:var(--error-color, #ef4444)}.editor-section__actions,.editor-actions,.editor-action__buttons{display:flex;flex-wrap:wrap;gap:8px}:is(.series-editor-list,.player-editor-list,.scene-editor-list,.power-flow-individual-list){display:grid;gap:12px}.editor-card,.editor-camera-group,.editor-subcard,.editor-action,.series-editor-card,.player-editor-card,.scene-editor-card,.power-flow-individual-card,.item-card{background:color-mix(in srgb,var(--primary-text-color) 3.8%,transparent);border:0;border-radius:18px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:grid;gap:12px;padding:14px}.series-editor-subgroup,.player-editor-subgroup,.editor-styles-subgroup{background:color-mix(in srgb,var(--primary-text-color) 2.5%,transparent);border:0;border-radius:14px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);display:grid;gap:10px;padding:12px}.series-editor-subgroup__title,.player-editor-subgroup__title,.editor-styles-subgroup__title{font-size:12px;font-weight:700}.editor-styles-subgroup__hint{color:var(--secondary-text-color);font-size:11px;line-height:1.45;margin-top:-4px}.editor-camera-group+.editor-camera-group{border-top:0;padding-top:14px}.editor-card__header,.editor-action__header,.series-editor-card__header,.player-editor-card__header,.scene-editor-card__header,.power-flow-individual-card__header,.item-card__header{align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}.editor-card__header strong,.editor-action__title,.series-editor-card__title,.player-editor-card__title,.scene-editor-card__title,.power-flow-individual-card__title,.item-card__title{font-size:13px;font-weight:800;letter-spacing:-0.01em}.editor-action__subtitle{color:var(--secondary-text-color);font-size:11px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.editor-entity-list{display:grid;gap:8px}.editor-entity-list__row{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(0,1fr) auto;min-width:0}.editor-entity-list__remove{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;height:34px;justify-content:center;min-width:34px;padding:0;width:34px}.editor-entity-list__remove ha-icon{--mdc-icon-size: 16px}.editor-entity-list__spacer{display:block;width:34px}.editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);margin:0;min-height:auto;padding:0;width:auto}.editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.editor-color-picker{align-items:center;background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 5px 12px rgba(0,0,0,0.10);cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}@media(max-width:640px){.editor-grid{grid-template-columns:1fr}}.editor-chip-radius__option{background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);font-size:12px;font-weight:700;padding:8px 13px;transition:background 150ms ease,box-shadow 150ms ease}.editor-chip-radius__option:has(input:checked){background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 22%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,transparent)}.editor-badge-pill{align-items:center;background:color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent);border-radius:999px;color:color-mix(in srgb,var(--primary-color, #4da3ff) 82%,var(--primary-text-color));display:inline-flex;font-size:11px;font-weight:800;gap:5px;line-height:1;padding:5px 10px}";

  // src/shared/editor-toggle-styles.ts
  var EDITOR_TOGGLE_STYLES = `${editor_toggle_default}
${editor_surface_default}`;

  // src/cards/camera/camera-editor.ts
  function objectRows(value) {
    if (!Array.isArray(value)) return [];
    const rows = value;
    return rows.filter((item) => isObject(item));
  }
  function editorConfig(raw) {
    const config = mergeConfig(DEFAULT_CONFIG, raw);
    const cameras = Array.isArray(config.cameras) ? config.cameras : [];
    const fields = {
      entity: typeof config.entity === "string" ? config.entity : "",
      language: typeof config.language === "string" ? config.language : "auto",
      cameras: cameras.map(normalizeCameraEntityId),
      camera_actions: objectRows(config.camera_actions),
      camera_detectors: objectRows(config.camera_detectors),
      event_recording: normalizeEventRecording(config.event_recording),
      expanded_actions: objectRows(config.expanded_actions),
      camera_streams: objectRows(config.camera_streams),
      camera_tap_actions: objectRows(config.camera_tap_actions)
    };
    const normalized = { ...config, ...fields };
    return normalized;
  }
  var _lazyNodaliaCameraCardEditor;
  function loadNodaliaCameraCardEditor() {
    if (_lazyNodaliaCameraCardEditor) {
      return _lazyNodaliaCameraCardEditor;
    }
    class NodaliaCameraCardEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = editorConfig(STUB_CONFIG);
        this._hass = null;
        this._entityOptionsSignature = "";
        this._onShadowInput = this._onShadowInput.bind(this);
        this._onShadowValueChanged = this._onShadowValueChanged.bind(this);
        this._onShadowClick = this._onShadowClick.bind(this);
      }
      _attachEditorShadowListeners() {
        window.NodaliaUtils.bindShadowListeners(this, [
          ["input", this._onShadowInput],
          ["change", this._onShadowInput],
          ["value-changed", this._onShadowValueChanged],
          ["click", this._onShadowClick]
        ], "editor");
      }
      _detachEditorShadowListeners() {
        window.NodaliaUtils.releaseShadowListeners(this, "editor");
      }
      connectedCallback() {
        this._attachEditorShadowListeners();
        window.NodaliaUtils?.bindEditorDialogLayoutFix?.(this);
      }
      disconnectedCallback() {
        this._detachEditorShadowListeners();
        window.NodaliaUtils?.releaseEditorDialogLayoutFix?.(this);
      }
      set hass(hass) {
        const nextSignature = this._getEntityOptionsSignature(hass);
        const shouldRender = !this._hass || nextSignature !== this._entityOptionsSignature || !this.shadowRoot?.firstChild;
        this._hass = hass;
        this._entityOptionsSignature = nextSignature;
        if (!shouldRender) {
          return;
        }
        const focusState = this._captureFocusState();
        this._render();
        this._restoreFocusState(focusState);
      }
      setConfig(config) {
        const focusState = this._captureFocusState();
        this._config = editorConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._render();
        this._restoreFocusState(focusState);
      }
      _editorLabel(key) {
        return window.NodaliaI18n?.editorStr?.(this._hass, this._config?.language ?? "auto", key) || key;
      }
      _getEntityOptionsSignature(hass = this._hass) {
        return window.NodaliaUtils.editorFilteredStatesSignature?.(
          hass,
          this._config?.language,
          (id) => /^(camera|binary_sensor|sensor|event|light|fan|humidifier|vacuum|cover|climate|lock|switch|input_boolean)\./.test(id)
        ) ?? "";
      }
      _captureFocusState() {
        return window.NodaliaUtils.captureEditorFocusState(this);
      }
      _restoreFocusState(focusState) {
        window.NodaliaUtils.restoreEditorFocusState(this, focusState);
      }
      _emitConfig(reRender = false) {
        const normalized = normalizeConfig(this._config);
        const outgoing = stripEqualToDefaults({
          ...normalized,
          camera_streams: compactCameraStreams(normalized.camera_streams),
          camera_tap_actions: compactCameraTapActions(normalized.camera_tap_actions, normalized),
          camera_detectors: compactCameraDetectors(normalized.camera_detectors)
        });
        fireEvent(this, "config-changed", {
          config: outgoing
        });
        if (reRender) {
          const focusState = this._captureFocusState();
          this._render();
          this._restoreFocusState(focusState);
        }
      }
      _editorCameras() {
        if (Array.isArray(this._config?.cameras) && this._config.cameras.length) {
          return this._config.cameras.map(normalizeCameraEntityId);
        }
        const entity = String(this._config?.entity ?? "").trim();
        return entity ? [entity] : [];
      }
      _syncEditorCameraStreams() {
        const cameras = this._editorCameras().filter(Boolean).slice(0, MAX_CAMERAS);
        const existing = Array.isArray(this._config?.camera_streams) ? this._config.camera_streams : [];
        this._config.camera_streams = cameras.map((camera) => {
          const configured = existing.find((item) => item?.camera === camera);
          return {
            provider: "home_assistant",
            client_id: "frigate",
            base_url: "",
            stream: cameraStreamName(camera),
            mode: "auto",
            url: "",
            muted: true,
            controls: false,
            ...isObject(configured) ? configured : {},
            camera
          };
        });
      }
      _syncEditorCameraTapActions() {
        const cameras = this._editorCameras().filter(Boolean).slice(0, MAX_CAMERAS);
        const existing = Array.isArray(this._config?.camera_tap_actions) ? this._config.camera_tap_actions : [];
        const legacy = {
          tap_action: this._config?.tap_action || "toggle",
          tap_service: this._config?.tap_service || "",
          tap_service_data: this._config?.tap_service_data || "",
          tap_service_target: this._config?.tap_service_target || "",
          tap_url: this._config?.tap_url || "",
          navigation_path: this._config?.navigation_path || "",
          tap_new_tab: this._config?.tap_new_tab === true
        };
        this._config.camera_tap_actions = cameras.map((camera) => {
          const configured = existing.find((item) => normalizeCameraEntityId(item?.camera) === camera);
          const source = isObject(configured) ? { camera, ...configured } : { camera, ...legacy };
          return normalizeCameraTapActions([source], [camera])[0];
        }).filter((item) => item !== void 0);
      }
      _migrateCameraReferences(previousCamera, nextCamera) {
        const previous = String(previousCamera || "").trim();
        const next = String(nextCamera || "").trim();
        if (!previous || previous === next) {
          return;
        }
        if (Array.isArray(this._config.camera_actions)) {
          this._config.camera_actions.forEach((action) => {
            if (action?.camera === previous) {
              action.camera = next;
            }
          });
        }
        if (Array.isArray(this._config.camera_detectors)) {
          this._config.camera_detectors.forEach((detector) => {
            if (detector?.camera === previous) {
              detector.camera = next;
            }
          });
        }
        if (Array.isArray(this._config.camera_tap_actions)) {
          this._config.camera_tap_actions.forEach((action) => {
            if (action?.camera === previous) {
              action.camera = next;
            }
          });
        }
        if (Array.isArray(this._config.camera_streams)) {
          this._config.camera_streams.forEach((stream) => {
            if (stream?.camera !== previous) {
              return;
            }
            stream.camera = next;
            if (!stream.stream || stream.stream === cameraStreamName(previous)) {
              stream.stream = cameraStreamName(next);
            }
          });
        }
      }
      _onShadowInput(event) {
        const target = event.target;
        if (!target || !isNativeEditorInput(target) || !target.dataset.field) {
          return;
        }
        const field = target.dataset.field;
        const cameraField = field.match(/^cameras\.(\d+)$/);
        const previousCamera = cameraField ? String(getByPath(this._config, field) || "").trim() : field === "entity" ? String(this._config.entity || "").trim() : "";
        const value = target instanceof HTMLInputElement && target.type === "checkbox" ? target.checked : target.value;
        setByPath(this._config, field, value);
        if (cameraField || field === "entity") {
          this._migrateCameraReferences(previousCamera, value);
        }
        if (field === "entity" && typeof value === "string" && value) {
          if (!Array.isArray(this._config.cameras) || !this._config.cameras.length) {
            this._config.cameras = [value];
          } else {
            this._config.cameras[0] = value;
          }
        } else if (cameraField?.[1] === "0") {
          this._config.entity = String(value || "").trim();
        }
        this._emitConfig(
          field === "tap_action" || field === "hold_action" || field === "event_recording.enabled" || field.includes("tap_action") || field.endsWith(".provider") || Boolean(cameraField) || field === "entity"
        );
      }
      _onShadowValueChanged(event) {
        const host = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.field));
        if (!host?.dataset?.field) {
          return;
        }
        event.stopPropagation();
        const detailValue = editorControlValue(event, host);
        if (typeof detailValue !== "string") return;
        const field = host.dataset.field;
        const cameraField = field.match(/^cameras\.(\d+)$/);
        const previousCamera = cameraField ? String(getByPath(this._config, field) || "").trim() : field === "entity" ? String(this._config.entity || "").trim() : "";
        const nextValue = String(detailValue || "").trim();
        setByPath(this._config, field, nextValue);
        if (cameraField || field === "entity") {
          this._migrateCameraReferences(previousCamera, nextValue);
        }
        if (field === "entity" && detailValue) {
          if (!Array.isArray(this._config.cameras) || !this._config.cameras.length) {
            this._config.cameras = [detailValue];
          } else {
            this._config.cameras[0] = detailValue;
          }
        } else if (cameraField?.[1] === "0") {
          this._config.entity = nextValue;
        }
        this._emitConfig(Boolean(cameraField) || field === "entity");
      }
      _onShadowClick(event) {
        const button = event.composedPath().find((node) => node instanceof HTMLButtonElement && Boolean(node.dataset.editorAction));
        if (button) {
          event.preventDefault();
          event.stopPropagation();
          const action = button.dataset.editorAction;
          const indexValue = button.dataset.index;
          const index = indexValue && /^\d+$/.test(indexValue) ? Number(indexValue) : Number.NaN;
          if (action === "add-camera") {
            if (!this._config.cameras.length) {
              this._config.cameras = this._editorCameras();
            }
            if (this._config.cameras.length < MAX_CAMERAS) {
              this._config.cameras.push("");
              this._render();
            }
            return;
          }
          if (action === "remove-camera" && Number.isInteger(index) && index >= 0 && index < this._editorCameras().length) {
            if (!this._config.cameras.length) {
              this._config.cameras = this._editorCameras();
            }
            const removedCamera = String(this._config.cameras[index] || "").trim();
            this._config.cameras.splice(index, 1);
            if (removedCamera && Array.isArray(this._config.camera_actions)) {
              this._config.camera_actions = this._config.camera_actions.filter((item) => item?.camera !== removedCamera);
            }
            if (removedCamera && Array.isArray(this._config.camera_detectors)) {
              this._config.camera_detectors = this._config.camera_detectors.filter((item) => item?.camera !== removedCamera);
            }
            if (removedCamera && Array.isArray(this._config.camera_tap_actions)) {
              this._config.camera_tap_actions = this._config.camera_tap_actions.filter((item) => item?.camera !== removedCamera);
            }
            if (removedCamera && Array.isArray(this._config.camera_streams)) {
              this._config.camera_streams = this._config.camera_streams.filter((item) => item?.camera !== removedCamera);
            }
            this._config.entity = this._config.cameras[0] || "";
            this._emitConfig(true);
            return;
          }
          if (action === "add-camera-action") {
            const cameraId = String(button.dataset.camera || "").trim();
            if (!cameraId) {
              return;
            }
            if (!Array.isArray(this._config.camera_actions)) {
              this._config.camera_actions = [];
            }
            if (this._config.camera_actions.filter((item) => item?.camera === cameraId).length < 8) {
              this._config.camera_actions.push({
                camera: cameraId,
                entity: "",
                name: "",
                icon: "",
                tap_action: "toggle"
              });
              this._render();
            }
            return;
          }
          if (action === "remove-camera-action" && Number.isInteger(index) && index >= 0 && index < this._config.camera_actions.length) {
            if (!Array.isArray(this._config.camera_actions)) {
              this._config.camera_actions = [];
            }
            this._config.camera_actions.splice(index, 1);
            this._emitConfig(true);
            return;
          }
          if (action === "add-camera-detector") {
            const cameras = this._editorCameras().filter(Boolean);
            const defaultCamera = String(button.dataset.camera || cameras[0] || this._config.entity || "").trim();
            if (!Array.isArray(this._config.camera_detectors)) {
              this._config.camera_detectors = [];
            }
            if (this._config.camera_detectors.length < 16) {
              this._config.camera_detectors.push({
                camera: defaultCamera,
                entity: "",
                event_type: "person",
                label: ""
              });
              if (!this._config.event_recording.enabled) {
                this._config.event_recording.enabled = true;
              }
              this._render();
            }
            return;
          }
          if (action === "remove-camera-detector" && Number.isInteger(index) && index >= 0 && index < this._config.camera_detectors.length) {
            this._config.camera_detectors.splice(index, 1);
            this._emitConfig(true);
            return;
          }
          if (action === "add-expanded-action") {
            if (!Array.isArray(this._config.expanded_actions)) {
              this._config.expanded_actions = [];
            }
            this._config.expanded_actions.push({
              entity: "",
              name: "",
              icon: "",
              tap_action: "toggle"
            });
            this._render();
            return;
          }
          if (action === "remove-expanded-action" && Number.isInteger(index) && index >= 0 && index < this._config.expanded_actions.length) {
            if (!Array.isArray(this._config.expanded_actions)) {
              this._config.expanded_actions = [];
            }
            this._config.expanded_actions.splice(index, 1);
            this._emitConfig(true);
          }
          return;
        }
      }
      _renderTextareaField(label, field, value, _options = {}) {
        const textValue = isObject(value) ? JSON.stringify(value, null, 2) : value ?? "";
        return `
      <label class="editor-field editor-field--full">
        <span>${escapeHtml(this._editorLabel(label))}</span>
        <textarea data-field="${escapeHtml(field)}">${escapeHtml(textValue)}</textarea>
      </label>
    `;
      }
      _renderTextField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        return `
      <label class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <input data-field="${escapeHtml(field)}" value="${escapeHtml(value ?? "")}" placeholder="${escapeHtml(options.placeholder || "")}" />
      </label>
    `;
      }
      _renderSelectField(label, field, value, options) {
        return `
      <label class="editor-field">
        <span>${escapeHtml(this._editorLabel(label))}</span>
        <select data-field="${escapeHtml(field)}">
          ${(options || []).map((option) => `
            <option value="${escapeHtml(option.value)}" ${String(value) === String(option.value) ? "selected" : ""}>
              ${escapeHtml(this._editorLabel(option.label))}
            </option>
          `).join("")}
        </select>
      </label>
    `;
      }
      _renderCheckboxField(label, field, checked) {
        return `
      <label class="editor-toggle">
        <input type="checkbox" data-field="${escapeHtml(field)}" ${checked ? "checked" : ""} />
        <span class="editor-toggle__switch" aria-hidden="true"></span>
        <span class="editor-toggle__label">${escapeHtml(this._editorLabel(label))}</span>
      </label>
    `;
      }
      _renderCameraEntityField(label, field, value, domains = "camera") {
        const tLabel = this._editorLabel(label);
        return `
      <label class="editor-field editor-field--full">
        <span>${escapeHtml(tLabel)}</span>
        <div class="editor-control-host" data-mounted-control="camera-entity" data-field="${escapeHtml(field)}" data-domains="${escapeHtml(domains)}" data-value="${escapeHtml(value || "")}"></div>
      </label>
    `;
      }
      _renderIconField(label, field, value) {
        return `
      <label class="editor-field">
        <span>${escapeHtml(this._editorLabel(label))}</span>
        <div
          class="editor-control-host"
          data-mounted-control="camera-icon"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(value || "")}"
        ></div>
      </label>
    `;
      }
      _mountCameraEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        if (host.querySelector("ha-entity-picker")) {
          return;
        }
        const field = host.dataset.field || "entity";
        const value = getByPath(this._config, field) || "";
        const domains = String(host.dataset.domains || "camera").split(",").filter(Boolean);
        const picker = document.createElement("ha-entity-picker");
        picker.dataset.field = field;
        Object.assign(picker, {
          hass: this._hass,
          value,
          includeDomains: domains.length ? domains : ["camera"],
          allowCustomEntity: true
        });
        host.replaceChildren(picker);
      }
      _mountIconPicker(host) {
        if (!(host instanceof HTMLElement) || host.querySelector("ha-icon-picker")) {
          return;
        }
        const picker = document.createElement("ha-icon-picker");
        picker.dataset.field = host.dataset.field || "icon";
        Object.assign(picker, { hass: this._hass, value: host.dataset.value || "" });
        host.replaceChildren(picker);
      }
      _renderCameraListSection(config) {
        const cameras = this._editorCameras();
        const rows = cameras.length ? cameras : [String(config.entity || "")];
        return `
      <section class="editor-section">
        <div class="editor-section__header">
          <div>
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.camera.cameras_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.camera.cameras_section_hint"))}</div>
          </div>
          <button type="button" data-editor-action="add-camera" ${rows.length >= MAX_CAMERAS ? "disabled" : ""}>
            ${escapeHtml(this._editorLabel("ed.camera.add_camera"))}
          </button>
        </div>
        <div class="editor-list">
          ${rows.map((cameraId, index) => `
            <div class="editor-card">
              <div class="editor-card__header">
                <span>${escapeHtml(this._editorLabel("ed.camera.camera_item"))} ${index + 1}</span>
                <button type="button" class="danger" data-editor-action="remove-camera" data-index="${index}">
                  ${escapeHtml(this._editorLabel("ed.camera.remove_camera"))}
                </button>
              </div>
              ${this._renderCameraEntityField("ed.camera.select_entity", `cameras.${index}`, cameraId)}
            </div>
          `).join("")}
        </div>
      </section>
    `;
      }
      _renderCameraDetectorsSection(config) {
        const cameras = this._editorCameras().filter(Boolean);
        const detectors = Array.isArray(config.camera_detectors) ? config.camera_detectors : [];
        const recording = normalizeEventRecording(config.event_recording);
        const showDetails = recording.enabled || detectors.length > 0;
        const cameraOptions = cameras.map((camId) => ({
          value: camId,
          label: this._hass?.states?.[camId]?.attributes?.friendly_name || camId
        }));
        const eventTypeOptions = CAMERA_DETECTOR_EVENT_TYPES.map((type) => ({
          value: type,
          label: `ed.camera.detector_type_${type}`
        }));
        return `
      <section class="editor-section">
        <div class="editor-section__header">
          <div>
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.camera.clips_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.camera.clips_section_hint"))}</div>
          </div>
          <button type="button" class="editor-button--primary" data-editor-action="add-camera-detector" ${detectors.length >= 16 ? "disabled" : ""}>
            ${escapeHtml(this._editorLabel("ed.camera.add_detector"))}
          </button>
        </div>
        <div class="editor-grid editor-grid--stacked">
          ${this._renderCheckboxField("ed.camera.clips_enabled", "event_recording.enabled", recording.enabled)}
          ${showDetails ? this._renderCheckboxField("ed.camera.clips_auto_record", "event_recording.auto_record", recording.auto_record !== false) : ""}
        </div>
        ${detectors.length ? `
          <div class="editor-list">
            ${detectors.map((detector, index) => `
              <div class="editor-card">
                <div class="editor-card__header">
                  <strong>${escapeHtml(this._editorLabel("ed.camera.detector_item"))} ${index + 1}</strong>
                  <button type="button" class="danger" data-editor-action="remove-camera-detector" data-index="${index}">
                    ${escapeHtml(this._editorLabel("ed.camera.remove_detector"))}
                  </button>
                </div>
                <div class="editor-grid">
                  ${cameraOptions.length > 1 ? `<label class="editor-field editor-field--full">
                        <span>${escapeHtml(this._editorLabel("ed.camera.detector_camera"))}</span>
                        <select data-field="camera_detectors.${index}.camera">
                          ${cameraOptions.map((opt) => `<option value="${escapeHtml(opt.value)}" ${String(detector.camera || cameras[0]) === opt.value ? "selected" : ""}>${escapeHtml(opt.label)}</option>`).join("")}
                        </select>
                      </label>` : ""}
                  ${this._renderCameraEntityField(
          "ed.camera.detector_entity",
          `camera_detectors.${index}.entity`,
          detector.entity,
          "binary_sensor,sensor,event,input_boolean,switch"
        )}
                  ${this._renderSelectField(
          "ed.camera.detector_event_type",
          `camera_detectors.${index}.event_type`,
          detector.event_type || "motion",
          eventTypeOptions
        )}
                  ${this._renderTextField(
          "ed.camera.detector_label",
          `camera_detectors.${index}.label`,
          detector.label,
          { placeholder: this._editorLabel("ed.camera.detector_label_placeholder") }
        )}
                </div>
              </div>
            `).join("")}
          </div>
        ` : ""}
        ${showDetails ? `
          <div class="editor-grid">
            ${this._renderTextField("ed.camera.clips_duration", "event_recording.duration", recording.duration, { placeholder: "20" })}
            ${this._renderTextField("ed.camera.clips_lookback", "event_recording.lookback", recording.lookback, { placeholder: "4" })}
            ${this._renderTextField("ed.camera.clips_cooldown", "event_recording.cooldown", recording.cooldown, { placeholder: "30" })}
            ${this._renderTextField("ed.camera.clips_max_clips", "event_recording.max_clips", recording.max_clips, { placeholder: "24" })}
            ${this._renderTextField("ed.camera.clips_storage_path", "event_recording.storage_path", recording.storage_path, { placeholder: "/media/nodalia_clips", fullWidth: true })}
            ${this._renderTextField("ed.camera.clips_media_source_dir", "event_recording.media_source_dir", recording.media_source_dir, { placeholder: "media-source://media_source/local/nodalia_clips", fullWidth: true })}
          </div>
        ` : ""}
      </section>
    `;
      }
      _renderExpandedActionsSection(config) {
        const cameras = this._editorCameras().filter(Boolean);
        const cameraActions = Array.isArray(config.camera_actions) ? config.camera_actions : [];
        const legacyActions = Array.isArray(config.expanded_actions) ? config.expanded_actions : [];
        return `
      <section class="editor-section">
        <div class="editor-section__header">
          <div>
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.camera.expanded_actions_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.camera.expanded_actions_section_hint"))}</div>
          </div>
        </div>
        <div class="editor-list">
          ${cameras.length ? cameras.map((cameraId, cameraIndex) => {
          const actions = cameraActions.map((action, sourceIndex) => ({ action, sourceIndex, legacy: false })).filter((item) => item.action?.camera === cameraId);
          const legacy = cameraIndex === 0 && !actions.length ? legacyActions.map((action, sourceIndex) => ({ action, sourceIndex, legacy: true })) : [];
          const rows = actions.length ? actions : legacy;
          const cameraName = this._hass?.states?.[cameraId]?.attributes?.friendly_name || cameraId;
          return `
            <div class="editor-camera-group">
              <div class="editor-card__header">
                <strong>${escapeHtml(cameraName)}</strong>
                <button type="button" data-editor-action="add-camera-action" data-camera="${escapeHtml(cameraId)}" ${actions.length >= 8 ? "disabled" : ""}>
                  ${escapeHtml(this._editorLabel("ed.camera.add_expanded_action"))}
                </button>
              </div>
              ${rows.length ? rows.map(({ action, sourceIndex, legacy: legacy2 }) => {
            const prefix = legacy2 ? `expanded_actions.${sourceIndex}` : `camera_actions.${sourceIndex}`;
            const removeAction = legacy2 ? "remove-expanded-action" : "remove-camera-action";
            return `
              <div class="editor-card">
                <div class="editor-card__header">
                  <span>${escapeHtml(this._editorLabel("ed.camera.expanded_action_item"))} ${sourceIndex + 1}</span>
                  <button type="button" class="danger" data-editor-action="${removeAction}" data-index="${sourceIndex}">
                    ${escapeHtml(this._editorLabel("ed.camera.remove_expanded_action"))}
                  </button>
                </div>
                <div class="editor-grid editor-grid--stacked">
                  ${this._renderCameraEntityField("ed.camera.expanded_action_entity", `${prefix}.entity`, action.entity, "light,fan,humidifier,vacuum,cover,climate,lock,switch,input_boolean")}
                  ${this._renderTextField("ed.camera.expanded_action_name", `${prefix}.name`, action.name, { fullWidth: true })}
                  ${this._renderIconField("ed.camera.expanded_action_icon", `${prefix}.icon`, action.icon)}
                  ${this._renderTextField("ed.notifications.icon_color", `${prefix}.icon_color`, action.icon_color, { placeholder: "var(--primary-color)" })}
                  ${this._renderSelectField("ed.camera.expanded_action_tap", `${prefix}.tap_action`, action.tap_action || "toggle", [
              { value: "toggle", label: "ed.entity.tap_toggle" },
              { value: "more-info", label: "ed.entity.tap_more_info" },
              { value: "service", label: "ed.entity.tap_service" }
            ])}
                  ${String(action.tap_action) === "service" ? this._renderTextField("ed.entity.tap_service_field", `${prefix}.tap_service`, action.tap_service, { placeholder: "lock.open", fullWidth: true }) + this._renderTextareaField("ed.entity.tap_service_data_json", `${prefix}.tap_service_data`, action.tap_service_data, { placeholder: "{}" }) : ""}
                </div>
              </div>
              `;
          }).join("") : `<div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.camera.expanded_actions_empty"))}</div>`}
            </div>
          `;
        }).join("") : `<div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.camera.expanded_actions_empty"))}</div>`}
        </div>
      </section>
    `;
      }
      _renderCameraTapActionsSection(config) {
        const cameras = this._editorCameras().filter(Boolean);
        const actions = Array.isArray(config.camera_tap_actions) ? config.camera_tap_actions : [];
        return `
      <section class="editor-section">
        <div class="editor-section__header">
          <div>
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.camera.tap_actions_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.camera.tap_actions_section_hint"))}</div>
          </div>
        </div>
        <div class="editor-list">
          ${cameras.map((cameraId, index) => {
          const action = actions.find((item) => item?.camera === cameraId) || { camera: cameraId, tap_action: "toggle" };
          const tapAction = String(action.tap_action || "toggle") === "auto" ? "more-info" : String(action.tap_action || "toggle");
          const cameraName = this._hass?.states?.[cameraId]?.attributes?.friendly_name || cameraId;
          const prefix = `camera_tap_actions.${index}`;
          return `
            <div class="editor-camera-group">
              <div class="editor-card__header"><strong>${escapeHtml(cameraName)}</strong></div>
              <div class="editor-grid editor-grid--stacked">
                ${this._renderSelectField("ed.camera.tap_action", `${prefix}.tap_action`, tapAction, [
            { value: "toggle", label: "ed.camera.tap_open_live" },
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "navigate", label: "ed.entity.tap_navigate" },
            { value: "url", label: "ed.entity.tap_open_url" },
            { value: "service", label: "ed.entity.tap_service" },
            { value: "none", label: "ed.entity.tap_none" }
          ])}
                ${tapAction === "service" ? this._renderTextField("ed.entity.tap_service_field", `${prefix}.tap_service`, action.tap_service, { placeholder: "camera.turn_on", fullWidth: true }) + this._renderTextareaField("ed.entity.tap_service_data_json", `${prefix}.tap_service_data`, action.tap_service_data, { placeholder: `{"entity_id":"${cameraId}"}` }) : ""}
                ${tapAction === "url" ? this._renderTextField("ed.entity.tap_url_field", `${prefix}.tap_url`, action.tap_url, { placeholder: "https://example.com", fullWidth: true }) + this._renderCheckboxField("ed.entity.tap_new_tab", `${prefix}.tap_new_tab`, action.tap_new_tab === true) : ""}
                ${tapAction === "navigate" ? this._renderTextField("ed.entity.navigation_path", `${prefix}.navigation_path`, action.navigation_path, { placeholder: "/lovelace/cameras", fullWidth: true }) : ""}
              </div>
            </div>
          `;
        }).join("")}
        </div>
      </section>
    `;
      }
      _renderCameraStreamsSection(config) {
        const cameras = this._editorCameras().filter(Boolean);
        const streams = Array.isArray(config.camera_streams) ? config.camera_streams : [];
        return `
      <section class="editor-section">
        <div class="editor-section__header">
          <div>
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.camera.live_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.camera.live_section_hint"))}</div>
          </div>
        </div>
        <div class="editor-list">
          ${cameras.map((cameraId, index) => {
          const stream = streams[index] || {};
          const provider = stream.provider || "home_assistant";
          const cameraName = this._hass?.states?.[cameraId]?.attributes?.friendly_name || cameraId;
          const prefix = `camera_streams.${index}`;
          return `
            <div class="editor-camera-group">
              <div class="editor-card__header"><strong>${escapeHtml(cameraName)}</strong></div>
              <div class="editor-grid editor-grid--stacked">
                ${this._renderSelectField("ed.camera.live_provider", `${prefix}.provider`, provider, [
            { value: "home_assistant", label: "ed.camera.live_provider_home_assistant" },
            { value: "frigate_go2rtc", label: "ed.camera.live_provider_frigate_go2rtc" },
            { value: "go2rtc", label: "ed.camera.live_provider_go2rtc" },
            { value: "iframe", label: "ed.camera.live_provider_iframe" }
          ])}
                ${provider === "home_assistant" ? `
                  ${this._renderCheckboxField("ed.camera.live_muted", `${prefix}.muted`, stream.muted !== false)}
                  ${this._renderCheckboxField("ed.camera.live_controls", `${prefix}.controls`, stream.controls === true)}
                ` : ""}
                ${provider === "frigate_go2rtc" ? `
                  ${this._renderTextField("ed.camera.live_stream_name", `${prefix}.stream`, stream.stream || cameraStreamName(cameraId), { placeholder: cameraStreamName(cameraId), fullWidth: true })}
                  ${this._renderTextField("ed.camera.live_frigate_client_id", `${prefix}.client_id`, stream.client_id || "frigate", { placeholder: "frigate", fullWidth: true })}
                  ${this._renderSelectField("ed.camera.live_mode", `${prefix}.mode`, stream.mode || "auto", [
            { value: "auto", label: "ed.camera.live_mode_auto" },
            { value: "webrtc", label: "ed.camera.live_mode_webrtc" },
            { value: "mse", label: "ed.camera.live_mode_mse" },
            { value: "hls", label: "ed.camera.live_mode_hls" },
            { value: "mjpeg", label: "ed.camera.live_mode_mjpeg" }
          ])}
                  ${this._renderCheckboxField("ed.camera.live_muted", `${prefix}.muted`, stream.muted !== false)}
                  ${this._renderCheckboxField("ed.camera.live_controls", `${prefix}.controls`, stream.controls === true)}
                ` : ""}
                ${provider === "go2rtc" ? `
                  ${this._renderTextField("ed.camera.live_base_url", `${prefix}.base_url`, stream.base_url, { placeholder: "https://frigate.local:1984", fullWidth: true })}
                  ${this._renderTextField("ed.camera.live_stream_name", `${prefix}.stream`, stream.stream || cameraStreamName(cameraId), { placeholder: cameraStreamName(cameraId), fullWidth: true })}
                  ${this._renderSelectField("ed.camera.live_mode", `${prefix}.mode`, stream.mode || "auto", [
            { value: "auto", label: "ed.camera.live_mode_auto" },
            { value: "webrtc", label: "ed.camera.live_mode_webrtc" },
            { value: "mse", label: "ed.camera.live_mode_mse" },
            { value: "hls", label: "ed.camera.live_mode_hls" },
            { value: "mjpeg", label: "ed.camera.live_mode_mjpeg" }
          ])}
                  ${this._renderCheckboxField("ed.camera.live_muted", `${prefix}.muted`, stream.muted !== false)}
                  ${this._renderCheckboxField("ed.camera.live_controls", `${prefix}.controls`, stream.controls === true)}
                ` : ""}
                ${provider === "iframe" ? this._renderTextField("ed.camera.live_url", `${prefix}.url`, stream.url, { placeholder: "https://camera.example/player", fullWidth: true }) : ""}
              </div>
            </div>
          `;
        }).join("")}
        </div>
      </section>
    `;
      }
      _render() {
        this._syncEditorCameraStreams();
        this._syncEditorCameraTapActions();
        if (!this.shadowRoot) return;
        const config = this._config;
        this.shadowRoot.innerHTML = `
      <style>
        ${EDITOR_TOGGLE_STYLES}
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__header">
            <div>
              <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.camera.general_section_title"))}</div>
              <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.camera.general_section_hint"))}</div>
            </div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderCameraEntityField("ed.camera.select_entity", "entity", config.entity)}
            ${this._renderTextField("ed.camera.name_placeholder", "name", config.name, { placeholder: "Entrada", fullWidth: true })}
            ${this._renderCheckboxField("ed.camera.show_name", "show_name", config.show_name !== false)}
            ${this._renderCheckboxField("ed.camera.show_state", "show_state", config.show_state !== false)}
            ${this._renderCheckboxField("ed.camera.show_status_chips", "show_status_chips", config.show_status_chips !== false)}
            ${this._renderCheckboxField("ed.camera.show_last_changed", "show_last_changed", config.show_last_changed !== false)}
            ${this._renderCheckboxField("ed.camera.show_preview_age", "show_preview_age", config.show_preview_age !== false)}
          </div>
        </section>
        ${this._renderCameraListSection(config)}
        ${this._renderCameraDetectorsSection(config)}
        ${this._renderCameraStreamsSection(config)}
        ${this._renderCameraTapActionsSection(config)}
        ${this._renderExpandedActionsSection(config)}
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="camera-entity"]').forEach((node) => {
          this._mountCameraEntityPicker(node);
        });
        this.shadowRoot.querySelectorAll('[data-mounted-control="camera-icon"]').forEach((node) => {
          this._mountIconPicker(node);
        });
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaCameraCardEditor = NodaliaCameraCardEditor;
    return NodaliaCameraCardEditor;
  }

  // src/cards/camera/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaCameraCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaCameraCardEditor);
  (function registerNodaliaCameraCardPicker() {
    try {
      const hass = window.NodaliaI18n?.resolveHass?.(null);
      const lang = window.NodaliaI18n?.resolveLanguage?.(hass, "auto") ?? "en";
      const pack = window.NodaliaI18n?.strings?.(lang)?.cameraCard ?? window.NodaliaI18n?.strings?.("en")?.cameraCard ?? {};
      const description = String(pack.cardDescription || "Nodalia-style camera preview with status chips and expanded view.");
      window.NodaliaUtils?.registerCustomCard?.({
        type: CARD_TAG,
        name: "Nodalia Camera Card",
        description,
        preview: true
      });
    } catch {
    }
  })();
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    CAMERA_LAYOUT,
    CAMERA_PRESENTATION,
    MAX_CAMERAS,
    normalizeConfig,
    normalizeCameras,
    normalizeExpandedActions,
    normalizeCameraActions,
    normalizeCameraTapActions,
    normalizeCameraStreams,
    compactCameraTapActions,
    compactCameraStreams,
    buildGo2rtcViewerUrl,
    buildGo2rtcWebSocketEndpoint,
    buildFrigateGo2rtcPath,
    signHomeAssistantPath,
    resolveGo2rtcPlayerSource,
    isMixedContentUrl,
    parseServiceData,
    formatRelativeAge,
    stripEqualToDefaults,
    isUsableCameraAccessToken,
    parseCameraProxyAuth,
    appendQueryParam
  };
  window.__NODALIA_CAMERA__ = publicApi;
  if (typeof globalThis !== "undefined") {
    globalThis.__NODALIA_CAMERA__ = publicApi;
  }
})();
