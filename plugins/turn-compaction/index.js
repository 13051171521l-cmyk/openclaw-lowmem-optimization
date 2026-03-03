/**
 * Turn-based Compaction Plugin for OpenClaw
 * 
 * Triggers compaction when EITHER condition is met:
 * 1. Token threshold exceeded (handled by OpenClaw built-in)
 * 2. Conversation turns reach N rounds (handled by this plugin)
 * 
 * @author yxcj
 * @license MIT
 */

const TURNS_THRESHOLD = 3; // Trigger compaction every 3 turns

// Turn counter per session
const turnCounts = new Map();

module.exports = {
  name: 'turn-compaction',
  version: '1.0.0',
  
  hooks: {
    /**
     * Called after each agent response
     */
    agent_end: async (ctx) => {
      const sessionKey = ctx.session?.key || 'default';
      
      // Increment turn count
      const currentTurns = (turnCounts.get(sessionKey) || 0) + 1;
      turnCounts.set(sessionKey, currentTurns);
      
      console.log(`[turn-compaction] Session ${sessionKey}: turn ${currentTurns}/${TURNS_THRESHOLD}`);
      
      // Check if threshold reached
      if (currentTurns >= TURNS_THRESHOLD) {
        console.log(`[turn-compaction] Triggering compaction for session ${sessionKey}`);
        turnCounts.set(sessionKey, 0); // Reset counter
        
        // Request compaction
        if (ctx.requestCompaction) {
          await ctx.requestCompaction({ reason: 'turn-threshold' });
        }
      }
    },
    
    /**
     * Called when session is reset
     */
    session_reset: async (ctx) => {
      const sessionKey = ctx.session?.key || 'default';
      turnCounts.delete(sessionKey);
      console.log(`[turn-compaction] Reset turn count for session ${sessionKey}`);
    }
  }
};
