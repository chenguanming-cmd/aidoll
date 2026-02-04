import { computed } from 'vue';

export function useUI(props: any) {
 const style = computed(() => ({
   position: 'absolute',
   left: '344px',
   top: '115px',
   width: '90px',
   height: '90px',
   zIndex: 3,
   cursor: props.disabled ? 'not-allowed' : 'pointer',
 }));

 // --- New: Define the image URL ---
 const imageUrl = computed(() => '/static/images/P_1/P_1_E_4.png');

 return {
   style,
   imageUrl,
 };
}