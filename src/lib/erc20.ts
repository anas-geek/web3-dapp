export const erc20Abi = [
    { type: 'function', name: 'decimals', stateMutability: 'view', inputs: [], outputs: [{ type: 'uint8' }] },
    { type: 'function', name: 'symbol', stateMutability: 'view', inputs: [], outputs: [{ type: 'string' }] },
    { type: 'function', name: 'balanceOf',stateMutability: 'view', inputs: [{ name:'owner', type:'address' }], outputs: [{ type:'uint256' }] },
    { type: 'function', name: 'transfer', stateMutability: 'nonpayable', inputs: [
        { name: 'to', type:'address' },
        { name: 'value', type:'uint256' }
    ], outputs: [{ type:'bool' }] },
] as const;