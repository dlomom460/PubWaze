import { API_URL } from "./supabase";

export class WebRTCService {
  private peerConnection: RTCPeerConnection | null = null;
  private roomId: string;
  private localStream: MediaStream | null = null;

  constructor(roomId: string) {
    this.roomId = roomId;
  }

  async initializeConnection() {
    // Create RTCPeerConnection with STUN server configuration
    this.peerConnection = new RTCPeerConnection({
      iceServers: [
        { urls: "stun:stun.l.google.com:19302" },
        { urls: "stun:stun1.l.google.com:19302" },
      ],
    });

    // Handle ICE candidates
    this.peerConnection.onicecandidate = async (event) => {
      if (event.candidate) {
        await this.sendICECandidate(event.candidate);
      }
    };

    // Handle incoming streams
    this.peerConnection.ontrack = (event) => {
      console.log("Received remote track:", event.streams[0]);
      // Emit event for UI to handle
      const videoElement = document.getElementById("remote-video") as HTMLVideoElement;
      if (videoElement) {
        videoElement.srcObject = event.streams[0];
      }
    };

    return this.peerConnection;
  }

  async startLocalStream(constraints: MediaStreamConstraints = { video: true, audio: true }) {
    try {
      this.localStream = await navigator.mediaDevices.getUserMedia(constraints);
      
      // Add local stream to peer connection
      if (this.peerConnection) {
        this.localStream.getTracks().forEach((track) => {
          this.peerConnection!.addTrack(track, this.localStream!);
        });
      }

      return this.localStream;
    } catch (error) {
      console.error("Error accessing media devices:", error);
      throw error;
    }
  }

  async createOffer() {
    if (!this.peerConnection) {
      throw new Error("Peer connection not initialized");
    }

    const offer = await this.peerConnection.createOffer();
    await this.peerConnection.setLocalDescription(offer);

    // Send offer to signaling server
    await fetch(`${API_URL}/webrtc/offer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomId: this.roomId, offer }),
    });

    return offer;
  }

  async createAnswer(offer: RTCSessionDescriptionInit) {
    if (!this.peerConnection) {
      throw new Error("Peer connection not initialized");
    }

    await this.peerConnection.setRemoteDescription(offer);
    const answer = await this.peerConnection.createAnswer();
    await this.peerConnection.setLocalDescription(answer);

    // Send answer to signaling server
    await fetch(`${API_URL}/webrtc/answer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomId: this.roomId, answer }),
    });

    return answer;
  }

  async handleAnswer(answer: RTCSessionDescriptionInit) {
    if (!this.peerConnection) {
      throw new Error("Peer connection not initialized");
    }

    await this.peerConnection.setRemoteDescription(answer);
  }

  async addICECandidate(candidate: RTCIceCandidateInit) {
    if (!this.peerConnection) {
      throw new Error("Peer connection not initialized");
    }

    await this.peerConnection.addIceCandidate(candidate);
  }

  private async sendICECandidate(candidate: RTCIceCandidate) {
    await fetch(`${API_URL}/webrtc/ice-candidate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomId: this.roomId, candidate: candidate.toJSON() }),
    });
  }

  async pollForUpdates() {
    try {
      const response = await fetch(`${API_URL}/webrtc/session/${this.roomId}`);
      const data = await response.json();

      // Handle new offer if available
      if (data.offer && !this.peerConnection?.currentRemoteDescription) {
        await this.createAnswer(data.offer.offer);
      }

      // Handle answer if available
      if (data.answer && this.peerConnection?.signalingState === "have-local-offer") {
        await this.handleAnswer(data.answer.answer);
      }

      // Handle ICE candidates
      if (data.iceCandidates) {
        for (const iceData of data.iceCandidates) {
          if (iceData.candidate) {
            await this.addICECandidate(iceData.candidate);
          }
        }
      }
    } catch (error) {
      console.error("Error polling for updates:", error);
    }
  }

  stopLocalStream() {
    if (this.localStream) {
      this.localStream.getTracks().forEach((track) => track.stop());
      this.localStream = null;
    }
  }

  closeConnection() {
    this.stopLocalStream();
    
    if (this.peerConnection) {
      this.peerConnection.close();
      this.peerConnection = null;
    }
  }
}
