// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";

contract PixelCoin is ERC20, ERC20Burnable, Ownable {
    uint256 public constant INITIAL_SUPPLY = 1000000 * 10**18; // 1 million tokens
    uint256 public constant MINT_AMOUNT = 10 * 10**18; // 10 tokens per action
    
    mapping(address => uint256) public lastMintTime;
    uint256 public mintCooldown = 1 seconds; // Cooldown between mints
    
    event TokensMinted(address indexed to, uint256 amount);
    event CooldownUpdated(uint256 newCooldown);
    
    constructor() ERC20("PixelCoin", "PXC") Ownable(msg.sender) {
        _mint(msg.sender, INITIAL_SUPPLY);
    }
    
    // Mint tokens for game actions
    function mintForGame(address to) external onlyOwner {
        require(block.timestamp >= lastMintTime[to] + mintCooldown, "Mint cooldown not finished");
        
        _mint(to, MINT_AMOUNT);
        lastMintTime[to] = block.timestamp;
        
        emit TokensMinted(to, MINT_AMOUNT);
    }
    
    // Mint specific amount (for admin)
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
        emit TokensMinted(to, amount);
    }
    
    // Update mint cooldown
    function setMintCooldown(uint256 newCooldown) external onlyOwner {
        mintCooldown = newCooldown;
        emit CooldownUpdated(newCooldown);
    }
    
    // Get user's last mint time
    function getLastMintTime(address user) external view returns (uint256) {
        return lastMintTime[user];
    }
    
    // Check if user can mint
    function canMint(address user) external view returns (bool) {
        return block.timestamp >= lastMintTime[user] + mintCooldown;
    }
    
    // Get time until next mint
    function getTimeUntilMint(address user) external view returns (uint256) {
        if (block.timestamp >= lastMintTime[user] + mintCooldown) {
            return 0;
        }
        return lastMintTime[user] + mintCooldown - block.timestamp;
    }
} 